export interface StockDatasheet {
  d: string
  k: string
  f: string
  web: boolean
}

export interface StockItem {
  code: string
  pn: string
  type: string
  tech: string
  family: string
  chip: string
  size: string
  qty: number
  pending: number
  ds: StockDatasheet[]
}

export interface StockData {
  meta: {
    title: string
    updated: string
    references: number
    totalQty: number
    withDatasheet: number
    datasheetsAvailable?: number
  }
  items: StockItem[]
}

/** Buffer-stock and supply programs for large accounts. */
export const SUPPLY_POINTS = [
  'Dual-origin buffer stock: qualify Shanghai and Malaysia from day one, hold safety stock at the origin that serves your tariff and routing needs',
  'Call-off orders against annual frames — production slots reserved, releases on your forecast rhythm',
  'Vendor-managed inventory (VMI) for converters and service bureaus running continuous programs',
  'Consignment stock at your site or 3PL for critical supply chains — discussed case by case',
  'One documented spec across both plants, so a stock transfer is never a requalification',
]
