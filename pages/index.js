import dynamic from 'next/dynamic'
import Head from 'next/head'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import HeroDesk from '../components/HeroDesk'
import Widget from '../components/Widget'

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
import MofishTimer from '../components/tools/MofishTimer'

const TradSimp = dynamic(() => import('../components/tools/TradSimp'), { ssr: false })
const QRCodeGen = dynamic(() => import('../components/tools/QRCodeGen'), { ssr: false })

function SectionTitle({ icon, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-2 mb-4 mt-10"
    >
      <span className="text-base">{icon}</span>
      <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-mid)' }}>
        {label}
      </h2>
      <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
    </motion.div>
  )
}

export default function Home() {
  return (
    <>
      <Head>
        <title>社畜工具包 — 讓今天好過一點點</title>
        <meta name="description" content="台灣上班族必備工具：下班倒數、摸魚計時、中文大寫、匯率換算、郵遞區號..." />
      </Head>
      <Layout>
        {/* Hero */}
        <HeroDesk />

        {/* 生存工具 */}
        <SectionTitle icon="😮‍💨" label="生存工具" />
        <Widget id="mofish-timer" title="摸魚計時器" icon="🐟" accent="green">
          <MofishTimer />
        </Widget>

        {/* 文字工具 */}
        <SectionTitle icon="📝" label="文字工具" />
        <div className="space-y-4">
          <Widget id="chinese-number" title="中文數字大寫轉換" icon="一" accent="warm">
            <ChineseNumber />
          </Widget>
          <Widget id="full-half" title="全形 ↔ 半形轉換" icon="Ａ" accent="warm">
            <FullHalfWidth />
          </Widget>
          <Widget id="trad-simp" title="繁體 ↔ 簡體轉換" icon="繁" accent="warm">
            <TradSimp />
          </Widget>
          <Widget id="word-counter" title="字數統計" icon="#" accent="warm">
            <WordCounter />
          </Widget>
        </div>

        {/* 日期時間 */}
        <SectionTitle icon="📅" label="日期時間" />
        <div className="space-y-4">
          <Widget id="date-converter" title="民國 ↔ 西元換算" icon="📆" accent="blue">
            <DateConverter />
          </Widget>
          <Widget id="workday-calc" title="工作天計算" icon="🗓️" accent="blue">
            <WorkdayCalc />
          </Widget>
        </div>

        {/* 財務計算 */}
        <SectionTitle icon="💰" label="財務計算" />
        <div className="space-y-4">
          <Widget id="tax-calc" title="含稅／未稅換算" icon="💹" accent="green">
            <TaxCalc />
          </Widget>
          <Widget id="exchange-rate" title="匯率換算" icon="💱" accent="green">
            <ExchangeRate />
          </Widget>
        </div>

        {/* 查詢工具 */}
        <SectionTitle icon="🔍" label="查詢工具" />
        <div className="space-y-4">
          <Widget id="postal-code" title="郵遞區號查詢" icon="📮" accent="warm">
            <PostalCode />
          </Widget>
          <Widget id="english-address" title="英文地址格式化" icon="🏠" accent="warm">
            <EnglishAddress />
          </Widget>
          <Widget id="unit-converter" title="單位換算" icon="⚖️" accent="warm">
            <UnitConverter />
          </Widget>
        </div>

        {/* 實用工具 */}
        <SectionTitle icon="🔧" label="實用工具" />
        <div className="space-y-4 pb-20">
          <Widget id="password-gen" title="密碼產生器" icon="🔐" accent="blue">
            <PasswordGen />
          </Widget>
          <Widget id="qrcode-gen" title="QR Code 產生器" icon="◻" accent="blue">
            <QRCodeGen />
          </Widget>
        </div>
      </Layout>
    </>
  )
}
