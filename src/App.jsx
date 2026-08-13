import React, { useState, useEffect, useMemo } from 'react';
import { Search, ChevronRight, ChevronLeft, Check, Sprout, ClipboardList, BookOpen, BarChart3 } from 'lucide-react';
import storage from './storage';

// ---------- Data ----------
const FOOD_DATABASE = [
  // 野菜
  { name: '玉ねぎ', category: '野菜', status: 'high' },
  { name: 'にんにく', category: '野菜', status: 'high' },
  { name: '長ねぎ(白い部分)', category: '野菜', status: 'high' },
  { name: 'らっきょう', category: '野菜', status: 'high' },
  { name: 'アスパラガス', category: '野菜', status: 'high' },
  { name: 'カリフラワー', category: '野菜', status: 'high' },
  { name: 'マッシュルーム', category: '野菜', status: 'high' },
  { name: 'ごぼう', category: '野菜', status: 'high' },
  { name: 'セロリ', category: '野菜', status: 'high', note: '少量ならOKなことも' },
  { name: '人参', category: '野菜', status: 'low' },
  { name: '大根', category: '野菜', status: 'low' },
  { name: 'じゃがいも', category: '野菜', status: 'low' },
  { name: 'さつまいも', category: '野菜', status: 'low', note: '大量は注意' },
  { name: 'ほうれん草', category: '野菜', status: 'low' },
  { name: '小松菜', category: '野菜', status: 'low' },
  { name: 'チンゲン菜', category: '野菜', status: 'low' },
  { name: 'トマト', category: '野菜', status: 'low' },
  { name: 'きゅうり', category: '野菜', status: 'low' },
  { name: 'なす', category: '野菜', status: 'low' },
  { name: 'ズッキーニ', category: '野菜', status: 'low' },
  { name: 'パプリカ', category: '野菜', status: 'low' },
  { name: 'もやし', category: '野菜', status: 'low' },
  { name: 'ねぎ(緑の部分)', category: '野菜', status: 'low' },
  { name: 'しょうが', category: '野菜', status: 'low' },
  { name: 'たけのこ', category: '野菜', status: 'low' },
  // 果物
  { name: 'りんご', category: '果物', status: 'high' },
  { name: '梨', category: '果物', status: 'high' },
  { name: 'マンゴー', category: '果物', status: 'high' },
  { name: 'すいか', category: '果物', status: 'high' },
  { name: '桃', category: '果物', status: 'high' },
  { name: 'さくらんぼ', category: '果物', status: 'high' },
  { name: 'プルーン・ドライフルーツ', category: '果物', status: 'high' },
  { name: 'アボカド', category: '果物', status: 'high', note: '少量(1/8個)ならOK' },
  { name: 'バナナ', category: '果物', status: 'low', note: '熟れすぎに注意' },
  { name: 'いちご', category: '果物', status: 'low' },
  { name: 'ブルーベリー', category: '果物', status: 'low' },
  { name: 'みかん・オレンジ', category: '果物', status: 'low' },
  { name: 'グレープフルーツ', category: '果物', status: 'low' },
  { name: 'ぶどう', category: '果物', status: 'low' },
  { name: 'キウイ', category: '果物', status: 'low' },
  { name: 'パイナップル', category: '果物', status: 'low' },
  { name: 'レモン・ライム', category: '果物', status: 'low' },
  // 穀物
  { name: '小麦パン・パスタ・うどん', category: '穀物', status: 'high' },
  { name: 'ライ麦パン', category: '穀物', status: 'high' },
  { name: '大麦(麦茶含む)', category: '穀物', status: 'high' },
  { name: '白米', category: '穀物', status: 'low' },
  { name: '玄米', category: '穀物', status: 'low' },
  { name: 'ビーフン・米粉麺', category: '穀物', status: 'low' },
  { name: 'キヌア', category: '穀物', status: 'low' },
  { name: 'グルテンフリーパン', category: '穀物', status: 'low' },
  { name: 'オーツ麦', category: '穀物', status: 'low', note: '1食1/2カップ程度まで' },
  { name: '十割そば', category: '穀物', status: 'low' },
  // 豆類
  { name: '大豆・ひよこ豆・レンズ豆・あずき', category: '豆類', status: 'high' },
  { name: '木綿豆腐', category: '豆類', status: 'low' },
  { name: 'テンペ', category: '豆類', status: 'low' },
  { name: '枝豆', category: '豆類', status: 'low', note: '少量なら' },
  // 乳製品
  { name: '牛乳', category: '乳製品', status: 'high' },
  { name: 'ヨーグルト(普通)', category: '乳製品', status: 'high' },
  { name: 'アイスクリーム', category: '乳製品', status: 'high' },
  { name: 'カッテージ・リコッタチーズ', category: '乳製品', status: 'high' },
  { name: 'ラクトースフリー牛乳', category: '乳製品', status: 'low' },
  { name: 'アーモンドミルク', category: '乳製品', status: 'low' },
  { name: 'チェダー・パルメザンなど熟成チーズ', category: '乳製品', status: 'low' },
  { name: 'バター', category: '乳製品', status: 'low' },
  // タンパク質
  { name: '鶏肉・豚肉・牛肉(味付けなし)', category: 'タンパク質', status: 'low' },
  { name: '魚介類', category: 'タンパク質', status: 'low' },
  { name: '卵', category: 'タンパク質', status: 'low' },
  { name: '加工肉', category: 'タンパク質', status: 'high', note: '玉ねぎ・にんにく調味に注意' },
  // ナッツ
  { name: 'カシューナッツ・ピスタチオ', category: 'ナッツ', status: 'high' },
  { name: 'くるみ・マカダミア・ピーナッツ', category: 'ナッツ', status: 'low', note: '少量なら' },
  // 調味料
  { name: 'はちみつ', category: '調味料', status: 'high' },
  { name: '高果糖コーンシロップ', category: '調味料', status: 'high' },
  { name: '糖アルコール系甘味料(-オールと付くもの)', category: '調味料', status: 'high' },
  { name: '市販カレールー', category: '調味料', status: 'high', note: '玉ねぎ・にんにく由来のことが多い' },
  { name: 'メープルシロップ', category: '調味料', status: 'low' },
  { name: 'オリーブオイル', category: '調味料', status: 'low' },
  { name: 'しょうゆ・味噌', category: '調味料', status: 'low', note: '少量' },
  { name: '米酢', category: '調味料', status: 'low' },
  // 飲み物
  { name: '麦茶', category: '飲み物', status: 'high' },
  { name: 'カモミールティー', category: '飲み物', status: 'high' },
  { name: '緑茶・紅茶', category: '飲み物', status: 'low' },
  { name: 'コーヒー(ブラック)', category: '飲み物', status: 'low' },
  { name: 'ペパーミントティー', category: '飲み物', status: 'low' },
];

const FODMAP_GROUPS = [
  { id: 'lactose', name: '乳糖(ラクトース)', source: '牛乳・乳製品', testFood: '普通の牛乳', doses: ['大さじ2〜3(約30ml)', '大さじ4〜5(約60ml)', '1カップ(約200ml)'] },
  { id: 'fructan-wheat', name: 'フルクタン(小麦系)', source: 'パン・パスタ・うどん', testFood: '食パン', doses: ['1/2枚', '1枚', '1.5〜2枚'] },
  { id: 'fructan-allium', name: 'フルクタン(玉ねぎ・にんにく系)', source: '玉ねぎ・にんにく', testFood: '玉ねぎ(みじん切り)', doses: ['小さじ1', '大さじ1', '1/4個'] },
  { id: 'gos', name: 'GOS', source: '豆類', testFood: 'ひよこ豆(水煮)', doses: ['大さじ1', '大さじ2〜3', '1/2カップ'] },
  { id: 'fructose', name: '過剰果糖', source: 'はちみつ・マンゴーなど', testFood: 'はちみつ', doses: ['小さじ1', '小さじ2', '大さじ1'] },
  { id: 'polyols', name: 'ポリオール', source: 'きのこ・ドライフルーツなど', testFood: 'マッシュルーム', doses: ['2〜3個', '4〜5個', '7〜8個'] },
];

const SEVERITY_LABELS = ['なし', '軽い', '普通', 'ひどい'];
const BOWEL_OPTIONS = ['普通', '下痢気味', '便秘気味', '記録なし'];
const DEFAULT_PLAN = { phase: 'not_started', eliminationStartDate: null, groupIndex: 0, dayInGroup: 1 };

// ---------- Helpers ----------
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function formatDateJP(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function computeGroupVerdict(groupId, logs) {
  const testLogs = logs.filter(l => l.context && l.context.groupId === groupId && l.context.dayInGroup <= 3);
  if (testLogs.length === 0) return { status: 'no-data', logs: [] };
  const maxSeverity = Math.max(...testLogs.flatMap(l => [l.gas, l.bloating, l.pain]));
  return { status: maxSeverity >= 2 ? 'caution' : 'ok', logs: testLogs, maxSeverity };
}

// ---------- Small components ----------
function SeverityPicker({ label, value, onChange }) {
  return (
    <div className="mb-4">
      <div className="text-sm font-medium text-stone-700 mb-2">{label}</div>
      <div className="grid grid-cols-4 gap-2">
        {SEVERITY_LABELS.map((lv, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i)}
            className={
              'py-2 rounded-xl text-sm font-medium border transition-colors ' +
              (value === i
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-stone-200 text-stone-600 hover:border-emerald-300')
            }
          >
            {lv}
          </button>
        ))}
      </div>
    </div>
  );
}

function StampRow({ groupIndex, phase }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {FODMAP_GROUPS.map((g, i) => {
        const done = phase === 'done' || i < groupIndex;
        const active = phase === 'testing' && i === groupIndex;
        return (
          <div
            key={g.id}
            title={g.name}
            className={
              'w-9 h-9 rounded-full flex items-center justify-center border-2 text-xs font-serif shrink-0 ' +
              (done
                ? 'bg-amber-400 border-amber-400 text-white'
                : active
                ? 'border-emerald-500 text-emerald-700 bg-emerald-50'
                : 'border-stone-200 text-stone-300 bg-white')
            }
          >
            {done ? <Check size={16} /> : i + 1}
          </div>
        );
      })}
    </div>
  );
}

// ---------- Tabs ----------
function FoodGuideTab() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');

  const categories = useMemo(() => ['all', ...Array.from(new Set(FOOD_DATABASE.map(f => f.category)))], []);

  const filtered = useMemo(() => {
    return FOOD_DATABASE.filter(f => {
      if (statusFilter !== 'all' && f.status !== statusFilter) return false;
      if (catFilter !== 'all' && f.category !== catFilter) return false;
      if (query && !f.name.includes(query)) return false;
      return true;
    });
  }, [query, statusFilter, catFilter]);

  return (
    <div>
      <div className="relative mb-3">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="食品名で検索"
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>
      <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
        {['all', 'low', 'high'].map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={
              'shrink-0 px-3 py-1 rounded-full text-xs font-medium border ' +
              (statusFilter === s ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-600 border-stone-200')
            }
          >
            {s === 'all' ? 'すべて' : s === 'low' ? '低FODMAP' : '高FODMAP'}
          </button>
        ))}
      </div>
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCatFilter(c)}
            className={
              'shrink-0 px-3 py-1 rounded-full text-xs font-medium border ' +
              (catFilter === c ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-600 border-stone-200')
            }
          >
            {c === 'all' ? '全カテゴリ' : c}
          </button>
        ))}
      </div>
      <div className="space-y-1.5">
        {filtered.map((f, i) => (
          <div key={i} className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-stone-100 shadow-sm">
            <div>
              <div className="text-sm text-stone-800">{f.name}</div>
              {f.note && <div className="text-xs text-stone-400 mt-0.5">{f.note}</div>}
            </div>
            <span
              className={
                'shrink-0 ml-3 text-xs font-medium px-2 py-1 rounded-full ' +
                (f.status === 'low' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600')
              }
            >
              {f.status === 'low' ? '低FODMAP' : '高FODMAP'}
            </span>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center text-sm text-stone-400 py-8">該当する食品が見つかりません</div>
        )}
      </div>
    </div>
  );
}

function LogTab({ logs, onAdd, planContext }) {
  const [food, setFood] = useState('');
  const [gas, setGas] = useState(0);
  const [bloating, setBloating] = useState(0);
  const [pain, setPain] = useState(0);
  const [bowel, setBowel] = useState('普通');
  const [note, setNote] = useState('');

  const todayLogs = logs.filter(l => l.date === todayStr());

  function reset() {
    setFood('');
    setGas(0);
    setBloating(0);
    setPain(0);
    setBowel('普通');
    setNote('');
  }

  return (
    <div>
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 mb-5">
        <div className="text-sm font-medium text-stone-700 mb-3">今日食べたもの(任意)</div>
        <input
          value={food}
          onChange={e => setFood(e.target.value)}
          placeholder="例:カレー、玉ねぎ、豚肉"
          className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
        <SeverityPicker label="ガス" value={gas} onChange={setGas} />
        <SeverityPicker label="お腹の張り" value={bloating} onChange={setBloating} />
        <SeverityPicker label="腹痛" value={pain} onChange={setPain} />
        <div className="mb-4">
          <div className="text-sm font-medium text-stone-700 mb-2">便通</div>
          <div className="flex gap-2 flex-wrap">
            {BOWEL_OPTIONS.map(b => (
              <button
                key={b}
                onClick={() => setBowel(b)}
                className={
                  'px-3 py-1.5 rounded-full text-xs font-medium border ' +
                  (bowel === b ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-600 border-stone-200')
                }
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="メモ(任意)"
          rows={2}
          className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none"
        />
        {planContext && (
          <div className="text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2 mb-4">現在のプラン:{planContext}</div>
        )}
        <button
          onClick={() => {
            onAdd({ food, gas, bloating, pain, bowel, note });
            reset();
          }}
          className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
        >
          記録する
        </button>
      </div>

      <div className="text-sm font-medium text-stone-700 mb-2">今日の記録</div>
      {todayLogs.length === 0 ? (
        <div className="text-center text-sm text-stone-400 py-6 bg-white rounded-xl border border-stone-100">まだ記録がありません</div>
      ) : (
        <div className="space-y-2">
          {todayLogs.map(l => (
            <div key={l.id} className="bg-white rounded-xl border border-stone-100 shadow-sm p-3 text-sm">
              <div className="flex justify-between text-stone-400 text-xs mb-1">
                <span>{l.time}</span>
              </div>
              {l.food && <div className="text-stone-800 mb-1">{l.food}</div>}
              <div className="flex gap-3 text-xs text-stone-500">
                <span>ガス:{SEVERITY_LABELS[l.gas]}</span>
                <span>張り:{SEVERITY_LABELS[l.bloating]}</span>
                <span>痛み:{SEVERITY_LABELS[l.pain]}</span>
              </div>
              {l.note && <div className="text-xs text-stone-400 mt-1">{l.note}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PlanTab({ plan, onStart, onStartTesting, onAdvance, onBack, onReset, logs }) {
  if (plan.phase === 'not_started') {
    return (
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-center">
        <Sprout className="mx-auto text-emerald-600 mb-3" size={32} />
        <div className="font-serif text-lg text-stone-800 mb-2">低FODMAP期間を始めましょう</div>
        <p className="text-sm text-stone-500 mb-5 leading-relaxed">
          まずは2〜4週間、高FODMAP食品を避けて過ごします。お腹の調子が落ち着いてきたら、次のステップ(再導入)に進めます。
        </p>
        <button
          onClick={onStart}
          className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
        >
          低FODMAP期間を開始する
        </button>
      </div>
    );
  }

  if (plan.phase === 'elimination') {
    const days = Math.max(1, Math.floor((new Date() - new Date(plan.eliminationStartDate)) / 86400000) + 1);
    return (
      <div>
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-center mb-4">
          <div className="text-xs text-stone-400 mb-1">低FODMAP期間</div>
          <div className="font-mono text-4xl text-emerald-700 mb-1">
            {days}
            <span className="text-lg text-stone-400">日目</span>
          </div>
          <p className="text-sm text-stone-500 mt-3 leading-relaxed">
            調子が落ち着いてきたと感じたら、いつでも再導入を始めてOKです。焦らなくて大丈夫です。
          </p>
        </div>
        <button
          onClick={onStartTesting}
          className="w-full py-2.5 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-900 transition-colors"
        >
          再導入を始める
        </button>
      </div>
    );
  }

  if (plan.phase === 'testing') {
    const group = FODMAP_GROUPS[plan.groupIndex];
    const isTestDay = plan.dayInGroup <= 3;
    const verdict = computeGroupVerdict(group.id, logs);
    return (
      <div>
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 mb-4">
          <div className="text-xs text-stone-400 mb-2">
            再導入プラン({plan.groupIndex + 1}/{FODMAP_GROUPS.length}グループ)
          </div>
          <StampRow groupIndex={plan.groupIndex} phase={plan.phase} />
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 mb-4">
          {isTestDay ? (
            <>
              <div className="text-xs text-emerald-600 font-medium mb-1">テスト中 · {plan.dayInGroup}日目 / 3日</div>
              <div className="font-serif text-xl text-stone-800 mb-1">{group.name}</div>
              <div className="text-xs text-stone-400 mb-4">主な食品:{group.source}</div>
              <div className="bg-amber-50 rounded-xl p-4 mb-2">
                <div className="text-xs text-stone-500 mb-1">今日試す量の目安</div>
                <div className="text-lg text-stone-800 font-medium">
                  {group.testFood} {group.doses[plan.dayInGroup - 1]}
                </div>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">量はあくまで目安です。無理せず、つらければ中断してOKです。</p>
            </>
          ) : (
            <>
              <div className="text-xs text-stone-500 font-medium mb-1">お休み期間(ウォッシュアウト) · {plan.dayInGroup - 3}日目 / 2</div>
              <div className="font-serif text-xl text-stone-800 mb-1">低FODMAPに戻ります</div>
              <p className="text-sm text-stone-500 leading-relaxed mt-2">
                次のグループを試す前に、腸を落ち着かせる期間です。いつも通り低FODMAPで過ごしましょう。
              </p>
            </>
          )}
        </div>

        {verdict.status !== 'no-data' && (
          <div
            className={
              'rounded-xl p-3 mb-4 text-sm ' +
              (verdict.status === 'ok' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')
            }
          >
            {verdict.status === 'ok'
              ? 'ここまでの記録では目立った反応は見られません'
              : 'ここまでの記録でやや強めの症状が出ています。無理せず判断してください'}
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={onBack}
            disabled={plan.groupIndex === 0 && plan.dayInGroup === 1}
            className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-500 text-sm disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={onAdvance}
            className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1"
          >
            次の日へ進む <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  if (plan.phase === 'done') {
    return (
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-center">
        <StampRow groupIndex={FODMAP_GROUPS.length} phase="done" />
        <div className="font-serif text-lg text-stone-800 mt-4 mb-2">全グループのテストが完了しました</div>
        <p className="text-sm text-stone-500 mb-4 leading-relaxed">「振り返り」タブで、グループごとの反応を確認できます。</p>
        <button onClick={onReset} className="text-xs text-stone-400 underline">
          プランを最初からやり直す
        </button>
      </div>
    );
  }

  return null;
}

function ReviewTab({ logs }) {
  const groupsWithData = FODMAP_GROUPS.map(g => ({ group: g, verdict: computeGroupVerdict(g.id, logs) })).filter(
    x => x.verdict.status !== 'no-data'
  );

  return (
    <div>
      {groupsWithData.length === 0 ? (
        <div className="text-center text-sm text-stone-400 py-8 bg-white rounded-xl border border-stone-100 mb-6">
          再導入プランを進めると、ここにグループごとの結果が表示されます
        </div>
      ) : (
        <div className="space-y-3 mb-6">
          {groupsWithData.map(({ group, verdict }) => (
            <div key={group.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="font-serif text-stone-800">{group.name}</div>
                <span
                  className={
                    'text-xs font-medium px-2 py-1 rounded-full ' +
                    (verdict.status === 'ok' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600')
                  }
                >
                  {verdict.status === 'ok' ? '問題なさそう' : '要注意かも'}
                </span>
              </div>
              <div className="text-xs text-stone-400">記録{verdict.logs.length}件</div>
            </div>
          ))}
        </div>
      )}

      <div className="text-sm font-medium text-stone-700 mb-2">記録一覧(全{logs.length}件)</div>
      {logs.length === 0 ? (
        <div className="text-center text-sm text-stone-400 py-6 bg-white rounded-xl border border-stone-100">まだ記録がありません</div>
      ) : (
        <div className="space-y-2">
          {logs.slice(0, 30).map(l => (
            <div key={l.id} className="bg-white rounded-xl border border-stone-100 shadow-sm p-3 text-sm">
              <div className="flex justify-between text-stone-400 text-xs mb-1">
                <span>
                  {formatDateJP(l.date)} {l.time}
                </span>
                {l.context && <span>{(FODMAP_GROUPS.find(g => g.id === l.context.groupId) || {}).name}</span>}
              </div>
              {l.food && <div className="text-stone-800">{l.food}</div>}
              <div className="flex gap-3 text-xs text-stone-500 mt-1">
                <span>ガス:{SEVERITY_LABELS[l.gas]}</span>
                <span>張り:{SEVERITY_LABELS[l.bloating]}</span>
                <span>痛み:{SEVERITY_LABELS[l.pain]}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- App ----------
export default function App() {
  const [activeTab, setActiveTab] = useState('plan');
  const [logs, setLogs] = useState([]);
  const [plan, setPlan] = useState(DEFAULT_PLAN);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const l = await storage.get('logs');
      if (l) setLogs(JSON.parse(l.value));
    } catch (e) {}
    try {
      const p = await storage.get('plan-state');
      if (p) setPlan(JSON.parse(p.value));
    } catch (e) {}
    setLoading(false);
  }

  async function persistLogs(next) {
    setLogs(next);
    try {
      await storage.set('logs', JSON.stringify(next));
    } catch (e) {
      setError('保存に失敗しました');
    }
  }

  async function persistPlan(next) {
    setPlan(next);
    try {
      await storage.set('plan-state', JSON.stringify(next));
    } catch (e) {
      setError('保存に失敗しました');
    }
  }

  function handleAddLog(entry) {
    const context = plan.phase === 'testing' ? { groupId: FODMAP_GROUPS[plan.groupIndex].id, dayInGroup: plan.dayInGroup } : null;
    const newEntry = {
      id: uid(),
      date: todayStr(),
      time: new Date().toTimeString().slice(0, 5),
      ...entry,
      context,
    };
    persistLogs([newEntry, ...logs]);
  }

  function handleStart() {
    persistPlan({ ...DEFAULT_PLAN, phase: 'elimination', eliminationStartDate: todayStr() });
  }
  function handleStartTesting() {
    persistPlan({ ...plan, phase: 'testing', groupIndex: 0, dayInGroup: 1 });
  }
  function handleAdvance() {
    let { groupIndex, dayInGroup } = plan;
    dayInGroup += 1;
    if (dayInGroup > 5) {
      groupIndex += 1;
      dayInGroup = 1;
    }
    if (groupIndex >= FODMAP_GROUPS.length) {
      persistPlan({ ...plan, phase: 'done' });
    } else {
      persistPlan({ ...plan, groupIndex, dayInGroup });
    }
  }
  function handleBack() {
    let { groupIndex, dayInGroup } = plan;
    dayInGroup -= 1;
    if (dayInGroup < 1) {
      if (groupIndex === 0) return;
      groupIndex -= 1;
      dayInGroup = 5;
    }
    persistPlan({ ...plan, groupIndex, dayInGroup });
  }
  function handleReset() {
    persistPlan(DEFAULT_PLAN);
  }

  const planContextLabel =
    plan.phase === 'testing'
      ? `${FODMAP_GROUPS[plan.groupIndex].name} · ${plan.dayInGroup <= 3 ? `テスト${plan.dayInGroup}日目` : `お休み${plan.dayInGroup - 3}日目`}`
      : plan.phase === 'elimination'
      ? '低FODMAP期間中'
      : null;

  const TABS = [
    { id: 'plan', label: 'プラン', icon: Sprout },
    { id: 'log', label: '記録', icon: ClipboardList },
    { id: 'guide', label: '食品ガイド', icon: BookOpen },
    { id: 'review', label: '振り返り', icon: BarChart3 },
  ];

  if (loading) {
    return (
      <div className="min-h-[500px] flex items-center justify-center bg-stone-50">
        <div className="text-stone-400 text-sm">読み込み中…</div>
      </div>
    );
  }

  return (
    <div className="min-h-[600px] bg-stone-50 font-sans">
      <div className="max-w-md mx-auto px-4 pt-6 pb-24">
        <header className="mb-5">
          <h1 className="font-serif text-2xl text-stone-800 tracking-tight">おなか手帳</h1>
          <p className="text-xs text-stone-400 mt-1">低FODMAPからの再導入を、ゆるやかに</p>
        </header>

        <nav className="flex gap-1.5 mb-5 overflow-x-auto pb-1">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={
                  'shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors ' +
                  (activeTab === t.id ? 'bg-stone-800 border-stone-800 text-white' : 'bg-white border-stone-200 text-stone-500')
                }
              >
                <Icon size={14} /> {t.label}
              </button>
            );
          })}
        </nav>

        {error && <div className="text-xs text-rose-600 bg-rose-50 rounded-lg px-3 py-2 mb-4">{error}</div>}

        {activeTab === 'plan' && (
          <PlanTab
            plan={plan}
            onStart={handleStart}
            onStartTesting={handleStartTesting}
            onAdvance={handleAdvance}
            onBack={handleBack}
            onReset={handleReset}
            logs={logs}
          />
        )}
        {activeTab === 'log' && <LogTab logs={logs} onAdd={handleAddLog} planContext={planContextLabel} />}
        {activeTab === 'guide' && <FoodGuideTab />}
        {activeTab === 'review' && <ReviewTab logs={logs} />}

        <footer className="mt-8 text-center text-[11px] text-stone-300 leading-relaxed">
          このアプリは記録の補助を目的としており、医学的な診断ではありません。
          <br />
          症状が重い場合は医療機関にご相談ください。
        </footer>
      </div>
    </div>
  );
}
