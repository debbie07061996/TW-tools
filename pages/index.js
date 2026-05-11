import dynamic from 'next/dynamic'
import Layout from '../components/Layout'
import ChineseNumber from '../components/tools/ChineseNumber'
import FullHalfWidth from '../components/tools/FullHalfWidth'
import WordCounter from '../components/tools/WordCounter'
import DateConverter from '../components/tools/DateConverter'
import WorkdayCalc from '../components/tools/WorkdayCalc'
import TaxCalc from '../components/tools/TaxCalc'
import ExchangeRate from '../components/tools/ExchangeRate'
import PostalCode from '../components/tools/PostalCode'
import EnglishAddress from '../components/tools/EnglishAddress'
import UnitConverter from '../components/tools/UnitConverter'
import PasswordGen from '../components/tools/PasswordGen'

const TradSimp = dynamic(() => import('../components/tools/TradSimp'), { ssr: false })
const QRCodeGen = dynamic(() => import('../components/tools/QRCodeGen'), { ssr: false })

function SectionHeader({ label }) {
  return (
    <div className="mb-4 mt-2">
      <h2 className="text-lg font-bold text-indigo-900 border-b-2 border-indigo-100 pb-2">{label}</h2>
    </div>
  )
}

export default function Home() {
  return (
    <Layout>
      <div className="space-y-4">
        <SectionHeader label="📝 文字處理" />
        <ChineseNumber />
        <FullHalfWidth />
        <TradSimp />
        <WordCounter />

        <SectionHeader label="📅 日期時間" />
        <DateConverter />
        <WorkdayCalc />

        <SectionHeader label="💰 財務計算" />
        <TaxCalc />
        <ExchangeRate />

        <SectionHeader label="📍 查詢工具" />
        <PostalCode />
        <EnglishAddress />
        <UnitConverter />

        <SectionHeader label="🔧 實用工具" />
        <PasswordGen />
        <QRCodeGen />
      </div>
    </Layout>
  )
}
