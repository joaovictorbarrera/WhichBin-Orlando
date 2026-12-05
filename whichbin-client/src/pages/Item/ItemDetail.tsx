import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  FiArrowLeft,
  FiInfo,
  FiBox,
  FiClock,
  FiTrash2,
} from 'react-icons/fi'
import { FaRecycle } from 'react-icons/fa'
import PageLayout from '../../components/PageLayout'
import DetailStatus, {
  type DetailStatusType,
} from '../../components/DetailStatus'
import { fetchItemById, type Item } from '../../services/itemService'
import { isAbortError, isNotFoundError } from '../../helpers/ErrorHelper'
import './ItemDetail.css'

const disposalMethodLabels: Record<string, string> = {
  GARBAGE: 'Garbage',
  RECYCLING: 'Recycling',
  HAZARDOUS_WASTE: 'Hazardous Waste',
  LARGE_ITEM: 'Large Item Pickup',
  YARD_WASTE: 'Yard Waste',
  COMPOST: 'Compost',
  REUSE: 'Reuse',
  DROP_OFF: 'Drop-off',
  MULTIPLE_METHODS: 'Multiple Disposal Options',
  SPECIAL_HANDLING: 'Special Handling',
  CHECK_CITY_GUIDANCE: 'Check City Guidance',
}

type ItemDetailState = DetailStatusType | 'success'

type ItemDetailViewState = {
  itemId: string | undefined
  status: ItemDetailState
  item: Item | null
}

function ItemDetail() {
  const { itemId } = useParams<{ itemId: string }>()
  const [detailState, setDetailState] = useState<ItemDetailViewState>({
    itemId,
    status: itemId ? 'loading' : 'failed',
    item: null,
  })
  const [retryCount, setRetryCount] = useState(0)
  const status =
    detailState.itemId === itemId
      ? detailState.status
      : itemId
        ? 'loading'
        : 'failed'
  const item = detailState.itemId === itemId ? detailState.item : null
  const disposalLabel = disposalMethodLabels[item?.disposalMethod ?? '']
    ?? (item?.recyclable ? 'Recycling' : 'Disposal Guidance')

  useEffect(() => {
    if (!itemId) {
      return
    }

    const controller = new AbortController()
    let isMounted = true

    fetchItemById(itemId, controller.signal)
      .then((data) => {
        if (!isMounted) return
        setDetailState({ itemId, status: 'success', item: data })
      })
      .catch((err) => {
        if (!isMounted || isAbortError(err)) return
        setDetailState({
          itemId,
          status: isNotFoundError(err) ? 'not-found' : 'failed',
          item: null,
        })
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [itemId, retryCount])

  if (status !== 'success' || !item) {
    return (
      <PageLayout className="item-detail-page" width="wide">
        <Link className="item-detail-back-link" to="/item-search">
          <FiArrowLeft aria-hidden="true" />
          Back to Item Search
        </Link>

        <DetailStatus
          featureName="item"
          status={status === 'success' ? 'failed' : status}
          onRetry={() => {
            setDetailState({ itemId, status: 'loading', item: null })
            setRetryCount((count) => count + 1)
          }}
        />
      </PageLayout>
    )
  }

  return (
    <PageLayout className="item-detail-page" width="wide">
      <Link className="item-detail-back-link" to="/item-search">
        <FiArrowLeft aria-hidden="true" />
        Back to Item Search
      </Link>

      <article
        className={`item-detail-card ${
          item.recyclable ? 'item-detail-recyclable' : 'item-detail-trash'
        }`}
      >
        <div className="item-detail-header">
          <div className="item-detail-icon">
            {item.recyclable ? (
              <FaRecycle aria-hidden="true" />
            ) : (
              <FiTrash2 aria-hidden="true" />
            )}
          </div>

          <div className="item-detail-heading-content">
            <span className="item-detail-badge">
              {item.recyclable ? (
                <>
                  <FaRecycle aria-hidden="true" />
                  Recyclable
                </>
              ) : (
                <>
                  <FiTrash2 aria-hidden="true" />
                  Non-Recyclable
                </>
              )}
            </span>

            <h1>{item.name}</h1>
          </div>
        </div>

        <div className="item-detail-classification-banner">
          <FiInfo aria-hidden="true" />
          <div>
            <strong>{disposalLabel}</strong>
            <p>Follow the preparation requirements and collection options below.</p>
          </div>
        </div>

        {item.largeItem && (
          <section className="item-detail-large-item-banner" aria-labelledby="large-item-heading">
            <FiBox aria-hidden="true" />
            <div>
              <h2 id="large-item-heading">Large Item Pickup</h2>
              <p>
                The City of Orlando picks up some large items for free on your scheduled yard waste
                collection day. You don&apos;t need to schedule a separate pickup.{' '}
                <a
                  href="https://www.orlando.gov/Trash-Recycling/Get-Large-Items-Picked-Up"
                  target="_blank"
                  rel="noreferrer"
                >
                  Learn more about this collection process.
                </a>
              </p>
              <p className="item-detail-large-item-time">
                <FiClock aria-hidden="true" />
                Place items at the curb before 6 a.m. on your scheduled yard waste collection day.
              </p>
            </div>
          </section>
        )}

        <section className="item-detail-section" aria-labelledby="instructions-heading">
          <h2 id="instructions-heading" className="item-detail-section-title">
            <FiInfo aria-hidden="true" />
            Disposal Instructions
          </h2>
          <p className="item-detail-instructions">{item.information}</p>
          <a href="https://www.orlando.gov/Trash-Recycling/What-Goes-Where" target="_blank" rel="noreferrer">
            Further instructions from the City of Orlando
          </a>
        </section>

        <aside className="item-detail-reuse-banner" aria-labelledby="reuse-heading">
          <FaRecycle aria-hidden="true" />
          <div>
            <h2 id="reuse-heading">Consider Reuse</h2>
            <p>
              Many items can be reused. Call your local reuse center to confirm that it accepts
              the item before donating it. You can also repurpose the item yourself.
            </p>
          </div>
        </aside>

      </article>
    </PageLayout>
  )
}

export default ItemDetail
