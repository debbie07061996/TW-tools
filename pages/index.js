import dynamic from 'next/dynamic'
import Head from 'next/head'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import DeskHeader from '../components/desk/DeskHeader'
import CompanionWidget from '../components/desk/CompanionWidget'
import FortuneWidget from '../components/desk/FortuneWidget'
import TodoWidget from '../components/desk/TodoWidget'
import PomodoroWidget from '../components/desk/PomodoroWidget'
import MoodWidget from '../components/desk/MoodWidget'
import MusicWidget from '../components/desk/MusicWidget'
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

function SectionDivider({ icon, label }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 my-8"
    >
      <span className="text-sm">{icon}</span>
      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-light)' }}>{label}</span>
      <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
    </motion.div>
  )
}

function DeskCard({ id, children, delay = 0 }) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay, duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  return (
    <>
      <Head>
        <title>社畜工具包 — 讓今天好過一點點</title>
        <meta name="description" content="上班族療癒工作桌面：陪伴角色、番茄鐘、社畜占卜、Lo-fi 音樂..." />
      </Head>
      <Layout>
        {/* Desk header */}
        <DeskHeader />

        {/* ── 工作桌面 ── */}
        {/* Row 1: Companion + Fortune + Mood */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <DeskCard id="companion" delay={0.05}><CompanionWidget /></DeskCard>
          <DeskCard id="fortune" delay={0.1}><FortuneWidget /></DeskCard>
          <DeskCard id="mood" delay={0.15}><MoodWidget /></DeskCard>
        </div>

        {/* Row 2: Todo + Pomodoro + Music */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <DeskCard id="todo" delay={0.2}><TodoWidget /></DeskCard>
          </div>
          <div className="space-y-4">
            <DeskCard id="pomodoro" delay={0.25}><PomodoroWidget /></DeskCard>
          </div>
          <div className="space-y-4">
            <DeskCard id="music" delay={0.3}><MusicWidget /></DeskCard>
          </div>
        </div>

        {/* ── 工具區 ── */}
        <SectionDivider icon="🐟" label="生存工具" />
        <Widget id="mofish-timer" title="摸魚計時器" icon="🐟" accent="green">
          <MofishTimer />
        </Widget>

        <SectionDivider icon="📝" label="文字工具" />
        <div className="space-y-4">
          <Widget id="chinese-number" title="中文數字大寫轉換" icon="一" accent="warm"><ChineseNumber /></Widget>
          <Widget id="full-half" title="全形 ↔ 半形轉換" icon="Ａ" accent="warm"><FullHalfWidth /></Widget>
          <Widget id="trad-simp" title="繁體 ↔ 簡體轉換" icon="繁" accent="warm"><TradSimp /></Widget>
          <Widget id="word-counter" title="字數統計" icon="#" accent="warm"><WordCounter /></Widget>
        </div>

        <SectionDivider icon="📅" label="日期時間" />
        <div className="space-y-4">
          <Widget id="date-converter" title="民國 ↔ 西元換算" icon="📆" accent="blue"><DateConverter /></Widget>
          <Widget id="workday-calc" title="工作天計算" icon="🗓️" accent="blue"><WorkdayCalc /></Widget>
        </div>

        <SectionDivider icon="💰" label="財務計算" />
        <div className="space-y-4">
          <Widget id="tax-calc" title="含稅／未稅換算" icon="💹" accent="green"><TaxCalc /></Widget>
          <Widget id="exchange-rate" title="匯率換算" icon="💱" accent="green"><ExchangeRate /></Widget>
        </div>

        <SectionDivider icon="🔍" label="查詢工具" />
        <div className="space-y-4">
          <Widget id="postal-code" title="郵遞區號查詢" icon="📮" accent="warm"><PostalCode /></Widget>
          <Widget id="english-address" title="英文地址格式化" icon="🏠" accent="warm"><EnglishAddress /></Widget>
          <Widget id="unit-converter" title="單位換算" icon="⚖️" accent="warm"><UnitConverter /></Widget>
        </div>

        <SectionDivider icon="🔧" label="實用工具" />
        <div className="space-y-4 pb-20">
          <Widget id="password-gen" title="密碼產生器" icon="🔐" accent="blue"><PasswordGen /></Widget>
          <Widget id="qrcode-gen" title="QR Code 產生器" icon="◻" accent="blue"><QRCodeGen /></Widget>
        </div>
      </Layout>
    </>
  )
}
