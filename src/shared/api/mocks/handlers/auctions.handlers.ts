import { delay, http, HttpResponse } from 'msw'

import { AuctionListRequest, AuctionShowResponse, ProblemDetail, SetBetRequest, ValidationProblem } from '@/openapi/Api'
import { mockDb } from '@/shared/api/mocks'

import { applyBet } from '../store/selectors/apply-bet'
import { detailToListItem } from '../store/selectors/detail-to-list-item'
import { filterAuctions } from '../store/selectors/filter-auctions'
import { validateListRequest } from '../store/validators/list-request.validator'
import { validateSetBet } from '../store/validators/set-bet.validator'
import { createValidationProblem } from '../store/validators/validation-problem'

const BASE_URL = '/api/v1'

const predicate = (path: string): string => `${BASE_URL}${path}`

/** Ошибки API описаны схемами ProblemDetail и ValidationProblem, поэтому отдаём их как problem+json. */
const problemResponse = (problem: ProblemDetail | ValidationProblem, status: number) =>
  HttpResponse.json(problem, {
    status,
    headers: { 'Content-Type': 'application/problem+json' },
  })

const notFoundResponse = () =>
  problemResponse(
    {
      code: 'resource_not_found',
      title: 'Не найдено',
      message: 'Аукцион не найден',
    },
    404,
  )

/** Тело обязательно: клиент из OpenAPI парсит его как JSON и на пустом падает с невнятной ошибкой. */
const cancelledResponse = () =>
  problemResponse(
    {
      code: 'request_cancelled',
      title: 'Запрос отменён',
      message: 'Запрос был отменён клиентом',
    },
    499,
  )

const isBetsHistoryHidden = (auction: AuctionShowResponse) =>
  Boolean(auction.trading.hide_bets_history ?? auction.hide_bets_history)

const parseListRequestBody = async (request: Request): Promise<AuctionListRequest | Response> => {
  try {
    const rawBody = await request.text()

    if (!rawBody) {
      return {}
    }

    return JSON.parse(rawBody) as AuctionListRequest
  } catch {
    return problemResponse(
      {
        code: 'bad_request',
        title: 'Некорректный запрос',
        message: 'Не удалось прочитать тело запроса',
      },
      400,
    )
  }
}

export const auctionHandlers = [
  http.post(predicate('/auctions/list'), async ({ request }) => {
    const body = await parseListRequestBody(request)

    if (body instanceof Response) {
      return body
    }

    const validationErrors = validateListRequest(body)

    if (validationErrors.length > 0) {
      return problemResponse(createValidationProblem(validationErrors), 422)
    }

    if (request.signal.aborted) {
      return cancelledResponse()
    }

    await delay(250)

    if (request.signal.aborted) {
      return cancelledResponse()
    }

    const response = filterAuctions(mockDb.auctions, body)

    return HttpResponse.json(response)
  }),

  http.get(predicate('/auctions/:auctionUuid'), ({ params }) => {
    const auctionUuid = String(params.auctionUuid)
    const auction = mockDb.auctions.get(auctionUuid)

    if (!auction) {
      return notFoundResponse()
    }

    return HttpResponse.json(auction)
  }),

  http.get(predicate('/auctions/:auctionUuid/bets'), ({ params, request }) => {
    const auctionUuid = String(params.auctionUuid)
    const auction = mockDb.auctions.get(auctionUuid)

    if (!auction) {
      return notFoundResponse()
    }

    if (isBetsHistoryHidden(auction)) {
      return HttpResponse.json({ bets: [] })
    }

    const url = new URL(request.url)
    const all = url.searchParams.get('all') === 'true'
    let bets = mockDb.bets.get(auctionUuid) ?? []

    if (!all) {
      bets = bets.filter((bet) => !bet.is_rejected)
    }

    return HttpResponse.json({ bets })
  }),

  http.post(predicate('/auctions/:auctionUuid/bets'), async ({ params, request }) => {
    await delay(300)

    const auctionUuid = String(params.auctionUuid)
    const auction = mockDb.auctions.get(auctionUuid)

    if (!auction) {
      return notFoundResponse()
    }

    const body = (await request.json()) as SetBetRequest
    const errors = validateSetBet(auction, body)

    if (errors.length > 0) {
      return problemResponse(createValidationProblem(errors), 422)
    }

    const updated = applyBet(auctionUuid, mockDb.auctions, mockDb.bets, body)

    if (updated) {
      mockDb.listItems.set(auctionUuid, detailToListItem(updated))
    }

    return new HttpResponse(null, { status: 200 })
  }),
]
