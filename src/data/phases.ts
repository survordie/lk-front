/**
 * Модель статусов прототипа.
 *
 * Задание требует отделить обработку заявки от оплаты, поэтому два трека:
 *
 * 1. Обработка заявки (timeline): заявка получена → подбор товаров → предложение готово.
 * 2. Оплата (payment track): счёт выставлен → ожидает оплаты → оплачен → отгружен.
 *
 * Счёт выставляется не во время подбора, а когда предложение готово: до этого
 * момента трек оплаты пуст («счёт будет выставлен позже»). Итог может измениться,
 * пока одна позиция не подобрана, — это отражено в формулировках состояний.
 */

import { order } from './order'

export type PhaseKey = 'received' | 'matching' | 'proposal' | 'paid' | 'shipped'

export type StepState = 'done' | 'active' | 'upcoming'

export interface TimelineStep {
  title: string
  hint: string
  state: StepState
  /** Прогресс-бейдж, например «9 из 10». */
  progress?: string
}

export type PaymentState = StepState

export interface PhaseConfig {
  key: PhaseKey
  /** Подпись кнопки переключателя демо-состояний. */
  label: string
  /** Заголовок баннера текущего состояния. */
  bannerTitle: string
  /** Что происходит сейчас. */
  bannerText: string
  /** Действие покупателя; null — действие не требуется. */
  action: string | null
  timeline: TimelineStep[]
  payment: PaymentState[]
  /** Счёт уже выставлен: показывать сумму, счёт на скачивание и трек оплаты. */
  invoiceIssued: boolean
}

const STEP_RECEIVED_HINT = 'Заявка поступила в учётную систему торговой компании.'

const STEP_MATCHING_HINT =
  'Специалисты подбирают товары поставщиков по позициям вашей заявки.'

const STEP_MATCHING_DONE_HINT = 'Подбор товаров завершён по доступным позициям.'

const STEP_PROPOSAL_HINT =
  'Предложение по подобранным позициям сформировано для проверки.'

const PENDING_NOTE =
  'Позиция «Тройник DN160/110 45°» ещё не подобрана — её стоимость не входит в текущий итог.'

function buildTimeline(
  received: StepState,
  matching: StepState,
  proposal: StepState,
): TimelineStep[] {
  const matched = order.processedCount
  const total = order.totalCount
  return [
    {
      title: 'Заявка получена',
      hint: STEP_RECEIVED_HINT,
      state: received,
    },
    {
      title: 'Подбор товаров',
      hint:
        matching === 'active'
          ? STEP_MATCHING_HINT
          : matching === 'done'
            ? STEP_MATCHING_DONE_HINT
            : 'Подбор ещё не начинался.',
      state: matching,
      progress: matching === 'upcoming' ? undefined : `${matched} из ${total}`,
    },
    {
      title: 'Предложение готово',
      hint:
        proposal === 'upcoming'
          ? `Будет доступно после подбора позиций. ${PENDING_NOTE}`
          : STEP_PROPOSAL_HINT,
      state: proposal,
    },
  ]
}

export const phases: Record<PhaseKey, PhaseConfig> = {
  received: {
    key: 'received',
    label: 'Заявка получена',
    bannerTitle: 'Заявка получена',
    bannerText:
      'Заявка №853933 поступила в учётную систему. Менеджер приступит к подбору товаров: позиции и предварительный итог появятся после подбора. Счёт будет выставлен, когда предложение будет готово.',
    action: null,
    timeline: buildTimeline('active', 'upcoming', 'upcoming'),
    payment: ['upcoming', 'upcoming', 'upcoming', 'upcoming'],
    invoiceIssued: false,
  },
  matching: {
    key: 'matching',
    label: 'Подбор товаров',
    bannerTitle: 'Идёт подбор товаров',
    bannerText:
      'Специалисты подбирают товары поставщиков: 9 позиций из 10 уже обработаны, по одной позиции идёт уточнение. Когда подбор завершится, мы сформируем предложение и выставим счёт.',
    action: null,
    timeline: buildTimeline('done', 'active', 'upcoming'),
    payment: ['upcoming', 'upcoming', 'upcoming', 'upcoming'],
    invoiceIssued: false,
  },
  proposal: {
    key: 'proposal',
    label: 'Предложение готово',
    bannerTitle: 'Предложение готово',
    bannerText:
      'Предложение сформировано по 9 подобранным позициям, счёт выставлен. Проверьте состав и цены: одна позиция ещё обрабатывается, поэтому сумма может измениться.',
    action: 'Проверьте предложение и оплатите счёт.',
    timeline: buildTimeline('done', 'done', 'active'),
    payment: ['done', 'active', 'upcoming', 'upcoming'],
    invoiceIssued: true,
  },
  paid: {
    key: 'paid',
    label: 'Оплачен',
    bannerTitle: 'Оплата получена',
    bannerText:
      'Счёт оплачен. Товар будет отгружен со склада в течение 2–7 рабочих дней. Если по неподобранной позиции потребуется доплата, мы пришлём обновлённый счёт.',
    action: null,
    timeline: buildTimeline('done', 'done', 'done'),
    payment: ['done', 'done', 'active', 'upcoming'],
    invoiceIssued: true,
  },
  shipped: {
    key: 'shipped',
    label: 'Отгружен',
    bannerTitle: 'Заказ отгружен',
    bannerText:
      'Товар передан в доставку. Спасибо, что выбрали нас! Если у вас останутся вопросы, напишите на buyer@example.com.',
    action: null,
    timeline: buildTimeline('done', 'done', 'done'),
    payment: ['done', 'done', 'done', 'done'],
    invoiceIssued: true,
  },
}

export const phaseOrder: PhaseKey[] = [
  'received',
  'matching',
  'proposal',
  'paid',
  'shipped',
]

export const paymentSteps = [
  { title: 'Счёт выставлен', hint: 'Счёт DEMO-853933 по подобранным позициям.' },
  { title: 'Ожидает оплаты', hint: 'Оплата по учебному счёту не производится.' },
  { title: 'Оплачен', hint: 'Деньги получены поставщиком.' },
  { title: 'Отгружен', hint: 'Товар передан в доставку.' },
]

export function isPhaseKey(value: string | null): value is PhaseKey {
  return value !== null && phaseOrder.includes(value as PhaseKey)
}