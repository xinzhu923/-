/* ============================================================
   Polished project illustrations — richer, fuller, more
   "screenshot-like" while matching the macaron palette.
   ============================================================ */

const P = {
  cyan:     '#7EC8C8',
  cyanBg:   'rgba(126,200,200,0.10)',
  cyanFill: 'rgba(126,200,200,0.20)',
  lavender: '#B8A8D8',
  lavBg:    'rgba(184,168,216,0.10)',
  lavFill:  'rgba(184,168,216,0.20)',
  peach:    '#F0A890',
  peachBg:  'rgba(240,168,144,0.08)',
  peachFill:'rgba(240,168,144,0.18)',
  white:    '#FFFFFF',
  cardBg:   '#FBFBFB',
  line:     'rgba(0,0,0,0.05)',
  text:     '#A0A0A0',
  dark:     '#2D2D2D',
}

const W = 320, H = 200

/* ============================================================
   1. Algorithm Viz — code panel + colorful node graph
   ============================================================ */
function AlgoViz() {
  const nodes = [
    {x:175,y:20},{x:110,y:65},{x:240,y:65},
    {x:70,y:115},{x:145,y:105},{x:210,y:105},{x:270,y:115},
    {x:40,y:165},{x:100,y:155},{x:155,y:155},{x:230,y:165},
  ]
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[3,8],[4,9],[5,9],[6,10]]
  const nodeColors = [P.cyan,P.lavender,P.peach,P.cyan,P.lavender,P.peach,P.cyan,P.lavender,P.peach,P.cyan,P.lavender]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{width:'100%',height:'100%',display:'block'}}>
      {/* Code panel bg */}
      <rect x="8" y="8" width="100" height="184" rx="10" fill={P.white} stroke={P.line}/>
      {/* Code lines */}
      <rect x="18" y="18" width="80" height="4" rx="2" fill={P.cyan} opacity="0.4"/>
      {[28,36,44,52,62,70,78,88,96,104,114,122,132,140,150,160].map((y,i)=>
        <rect key={i} x={18+(i%3)*8} y={y} width={60-(i%3)*10} height="3" rx="1.5" fill={P.text} opacity={0.15+Math.random()*0.1}/>
      )}
      {/* Graph area */}
      <rect x="116" y="8" width="196" height="184" rx="10" fill={P.cardBg} stroke={P.line}/>
      {/* Grid */}
      {[0,1,2,3,4,5].map(i=><line key={`g${i}`} x1={116} y1={40+i*32} x2={312} y2={40+i*32} stroke={P.line} strokeWidth="0.5"/>)}
      {/* Edges */}
      {edges.map(([a,b],i)=>
        <line key={`e${i}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke={nodeColors[a]} strokeWidth="1.5" opacity="0.45"/>
      )}
      {/* Nodes */}
      {nodes.map((n,i)=>
        <g key={`n${i}`}>
          <circle cx={n.x} cy={n.y} r="11" fill={P.white} stroke={nodeColors[i]} strokeWidth="2"/>
          <circle cx={n.x} cy={n.y} r="4.5" fill={nodeColors[i]}/>
        </g>
      )}
      {/* Root highlight */}
      <circle cx={175} cy={20} r="15" fill="none" stroke={P.cyan} strokeWidth="1" strokeDasharray="4 4" opacity="0.5"/>
      {/* Title bar */}
      <rect x="130" y="14" width="60" height="14" rx="7" fill={P.cyanBg}/>
      <text x="160" y="24" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600" fill={P.cyan}>BFS Traversal</text>
    </svg>
  )
}

/* ============================================================
   2. Blog CMS — featured post + sidebar + content
   ============================================================ */
function BlogCMS() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{width:'100%',height:'100%',display:'block'}}>
      <rect x="8" y="8" width="304" height="184" rx="10" fill={P.cardBg} stroke={P.line}/>
      {/* Top nav bar */}
      <rect x="8" y="8" width="304" height="28" rx="0" fill={P.white} stroke={P.line}/>
      <rect x="18" y="18" width="8" height="8" rx="4" fill={P.cyan}/>
      <rect x="32" y="18" width="40" height="4" rx="2" fill={P.dark} opacity="0.6"/>
      <rect x="32" y="26" width="56" height="3" rx="1.5" fill={P.text} opacity="0.3"/>
      <rect x="260" y="16" width="44" height="12" rx="6" fill={P.cyanBg}/>
      <text x="282" y="25" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.cyan}>Published</text>

      {/* Featured image */}
      <rect x="16" y="44" width="140" height="84" rx="8" fill={P.lavBg}/>
      <circle cx="70" cy="78" r="16" fill={P.lavender} opacity="0.18"/>
      <polygon points="78,74 78,82 86,78" fill={P.lavender} opacity="0.3"/>
      <rect x="16" y="116" width="140" height="12" rx="0" fill={P.white} opacity="0.6"/>
      <rect x="24" y="120" width="80" height="4" rx="2" fill={P.dark} opacity="0.55"/>

      {/* Sidebar cards */}
      <rect x="164" y="44" width="140" height="40" rx="8" fill={P.white} stroke={P.line}/>
      <rect x="176" y="52" width="116" height="4" rx="2" fill={P.dark} opacity="0.5"/>
      <rect x="176" y="62" width="80" height="3" rx="1.5" fill={P.text} opacity="0.25"/>
      <rect x="176" y="70" width="56" height="3" rx="1.5" fill={P.text} opacity="0.2"/>

      <rect x="164" y="90" width="140" height="38" rx="8" fill={P.white} stroke={P.line}/>
      <rect x="176" y="98" width="100" height="4" rx="2" fill={P.dark} opacity="0.5"/>
      <rect x="176" y="108" width="56" height="3" rx="1.5" fill={P.text} opacity="0.25"/>
      <rect x="176" y="116" width="36" height="3" rx="1.5" fill={P.text} opacity="0.2"/>

      {/* Bottom stats row */}
      <rect x="16" y="136" width="80" height="48" rx="8" fill={P.white} stroke={P.line}/>
      <text x="56" y="156" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="14" fontWeight="700" fill={P.cyan}>128</text>
      <text x="56" y="172" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.text}>Articles</text>

      <rect x="104" y="136" width="80" height="48" rx="8" fill={P.white} stroke={P.line}/>
      <text x="144" y="156" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="14" fontWeight="700" fill={P.lavender}>3.2k</text>
      <text x="144" y="172" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.text}>Views</text>

      <rect x="192" y="136" width="112" height="48" rx="8" fill={P.white} stroke={P.line}/>
      {[208,228,248,268].map((x,i)=>
        <circle key={i} cx={x} cy={156} r="7" fill={[P.cyan,P.lavender,P.peach,P.cyan][i]} opacity="0.2"/>
      )}
      <text x="248" y="180" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.text}>Recent Contributors</text>
    </svg>
  )
}

/* ============================================================
   3. Grade Dashboard — stats + chart + detailed table
   ============================================================ */
function GradeDashboard() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{width:'100%',height:'100%',display:'block'}}>
      <rect x="8" y="8" width="304" height="184" rx="10" fill={P.cardBg} stroke={P.line}/>

      {/* Stat cards row */}
      {[
        {x:16,label:'总人数',val:'128',color:P.cyan},
        {x:100,label:'平均分',val:'86.5',color:P.lavender},
        {x:184,label:'优秀率',val:'34%',color:P.peach},
      ].map((s,i)=>
        <g key={`stat${i}`}>
          <rect x={s.x} y="16" width="76" height="44" rx="8" fill={P.white} stroke={P.line}/>
          <text x={s.x+38} y="34" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.text}>{s.label}</text>
          <text x={s.x+38} y="52" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="16" fontWeight="700" fill={s.color}>{s.val}</text>
        </g>
      )}

      {/* Mini bar chart */}
      <rect x="268" y="16" width="36" height="44" rx="8" fill={P.white} stroke={P.line}/>
      {[0,1,2,3].map(i=>
        <rect key={`bar${i}`} x={274+i*8} y={52-6-i*5} width="5" height={6+i*5} rx="2" fill={i%2===0?P.cyan:P.lavender} opacity="0.5"/>
      )}

      {/* Data table */}
      <rect x="16" y="70" width="288" height="114" rx="8" fill={P.white} stroke={P.line}/>
      {/* Header */}
      <rect x="16" y="70" width="288" height="24" rx="0" fill={P.cyanBg}/>
      {['学号','姓名','课程','成绩','等级'].map((h,i)=>
        <text key={`h${i}`} x={44+i*56} y="86" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600" fill={P.dark}>{h}</text>
      )}
      {/* Rows */}
      {[0,1,2].map(r=>{
        const grades = [92,85,78]
        const levels = ['A','B+','B']
        const colors = [P.cyan,P.lavender,P.peach]
        return (
          <g key={`row${r}`}>
            <line x1="24" y1={98+r*28} x2="296" y2={98+r*28} stroke={P.line}/>
            <text x="44" y={114+r*28} textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.text}>20240{r+1}</text>
            <text x="100" y={114+r*28} textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fill={P.dark}>学生{r+1}</text>
            <text x="156" y={114+r*28} textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fill={P.dark}>数据结构</text>
            <text x="212" y={114+r*28} textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="600" fill={P.dark}>{grades[r]}</text>
            <rect x={240} y={106+r*28} width="32" height="14" rx="7" fill={colors[r]} opacity="0.15"/>
            <text x={256} y={116+r*28} textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="600" fill={colors[r]}>{levels[r]}</text>
          </g>
        )
      })}
    </svg>
  )
}

/* ============================================================
   4. AI Image Recognition — upload → classify → result
   ============================================================ */
function AIImage() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{width:'100%',height:'100%',display:'block'}}>
      <rect x="8" y="8" width="304" height="184" rx="10" fill={P.cardBg} stroke={P.line}/>

      {/* Left: Image grid */}
      <rect x="16" y="16" width="130" height="112" rx="8" fill={P.white} stroke={P.line}/>
      <text x="81" y="32" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600" fill={P.dark}>Upload Images</text>
      {[0,1,2,3].map(i=>{
        const colors = [P.cyan,P.lavender,P.peach,P.cyan]
        return (
          <g key={`img${i}`}>
            <rect x={28+(i%2)*48} y={40+Math.floor(i/2)*36} width="36" height="28" rx="5" fill={colors[i]} opacity="0.12"/>
            {i===0 && <circle cx={46} cy={54} r="6" fill={colors[i]} opacity="0.25"/>}
            {i===1 && <rect x="58" y="48" width="8" height="8" rx="2" fill={colors[i]} opacity="0.25"/>}
            {i===2 && <polygon points="84,48 88,56 80,56" fill={colors[i]} opacity="0.25"/>}
            {i===3 && <circle cx="92" cy="76" r="5" fill={colors[i]} opacity="0.25"/>}
          </g>
        )
      })}
      <rect x="52" y="116" width="58" height="10" rx="5" fill={P.cyanBg}/>
      <text x="81" y="124" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fill={P.cyan}>4 Images Loaded</text>

      {/* Arrow connector */}
      <line x1="154" y1="72" x2="166" y2="72" stroke={P.cyan} strokeWidth="1.5" markerEnd="url(#a2)"/>
      <defs><marker id="a2" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill={P.cyan}/></marker></defs>

      {/* Right: Classification results */}
      <rect x="174" y="16" width="130" height="112" rx="8" fill={P.white} stroke={P.line}/>
      <text x="239" y="32" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600" fill={P.dark}>Classification</text>

      {[
        {label:'Cat',pct:94,color:P.cyan},
        {label:'Dog',pct:72,color:P.lavender},
        {label:'Bird',pct:48,color:P.peach},
        {label:'Fish',pct:19,color:P.cyan},
      ].map((r,i)=>
        <g key={`res${i}`}>
          <text x="184" y={52+i*20} fontFamily="Inter,sans-serif" fontSize="8" fill={P.dark}>{r.label}</text>
          <rect x="220" y={46+i*20} width={r.pct*0.75} height="8" rx="4" fill={r.color} opacity="0.15"/>
          <rect x="220" y={46+i*20} width={r.pct*0.75} height="8" rx="4" fill={r.color} opacity="0.35"/>
          <text x={226+r.pct*0.75} y={54+i*20} fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600" fill={r.color}>{r.pct}%</text>
        </g>
      )}

      {/* Bottom result badge */}
      <rect x="80" y="138" width="160" height="46" rx="10" fill={P.white} stroke={P.line}/>
      <rect x="96" y="148" width="18" height="18" rx="9" fill={P.cyanBg}/>
      <text x="105" y="161" textAnchor="middle" fontFamily="sans-serif" fontSize="10">✓</text>
      <text x="122" y="158" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="600" fill={P.dark}>Prediction Complete</text>
      <text x="122" y="172" fontFamily="Inter,sans-serif" fontSize="7" fill={P.text}>Top result: Cat (94% confidence)</text>
    </svg>
  )
}

/* ============================================================
   Export
   ============================================================ */
const illustrations = { 1: AlgoViz, 2: BlogCMS, 3: GradeDashboard, 4: AIImage }

export default function ProjectIllustration({ id }) {
  const Comp = illustrations[id]
  if (!Comp) return null
  return (
    <div style={{
      position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',
      background:'linear-gradient(135deg, rgba(126,200,200,0.03), rgba(184,168,216,0.03))',
    }}>
      <Comp />
    </div>
  )
}
