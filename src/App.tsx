import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Menu, X, Code2, ShoppingCart, Smartphone, Layers3, Megaphone, Palette, Headset, Mail, MapPin, Phone, Send, Sparkles, Monitor, ShieldCheck, Zap, Users, BriefcaseBusiness, LayoutDashboard, LogOut, LockKeyhole } from 'lucide-react'
import { isSupabaseConfigured, supabase } from './lib/supabase'

const services = [
  { icon: Monitor, title: 'Criação de websites', text: 'Websites modernos, rápidos e responsivos que apresentam a sua marca e convertem visitantes em clientes.' },
  { icon: ShoppingCart, title: 'Lojas virtuais', text: 'Experiências de comércio electrónico preparadas para vender produtos e serviços online.' },
  { icon: Smartphone, title: 'Aplicações móveis', text: 'Aplicações intuitivas para aproximar o seu negócio dos clientes, onde quer que estejam.' },
  { icon: Layers3, title: 'Sistemas de gestão', text: 'Ferramentas digitais para organizar operações, equipas, clientes e processos.' },
  { icon: Megaphone, title: 'Marketing digital', text: 'Estratégia, conteúdo e campanhas para aumentar a visibilidade da sua marca.' },
  { icon: Palette, title: 'Design gráfico e identidade visual', text: 'Criação de logótipos, materiais publicitários e identidade visual corporativa.' },
  { icon: Megaphone, title: 'Gestão de redes sociais', text: 'Planeamento, criação de conteúdos, publicação e gestão de comunidades digitais.' },
  { icon: Headset, title: 'Manutenção e suporte informático', text: 'Assistência técnica, manutenção de equipamentos e resolução de problemas informáticos.' },
  { icon: Code2, title: 'Consultoria tecnológica', text: 'Orientação estratégica para adoptar ou melhorar soluções tecnológicas.' }
]
const projects = [
  { name: 'Kwanza Market', type: 'Lojas virtuais', tag: 'Conceito de comércio electrónico', color: 'project-blue' },
  { name: 'Nexora Flow', type: 'Sistemas empresariais', tag: 'Conceito de gestão operacional', color: 'project-orange' },
  { name: 'Atlas Corporate', type: 'Websites', tag: 'Conceito de presença institucional', color: 'project-purple' },
  { name: 'Move Luanda', type: 'Aplicações móveis', tag: 'Conceito de mobilidade urbana', color: 'project-blue' },
  { name: 'Marca Essencial', type: 'Branding e design', tag: 'Conceito de identidade visual', color: 'project-orange' },
  { name: 'Conecta Digital', type: 'Marketing digital', tag: 'Conceito de comunicação de marca', color: 'project-purple' }
]
const team = [
  { role: 'Direcção Executiva', name: 'Alexandre Manuel', initials: 'AM', text: 'Gestão estratégica, visão empresarial e desenvolvimento do negócio.', specialty: 'Estratégia e liderança' },
  { role: 'Desenvolvimento', name: 'Marta Domingos', initials: 'MD', text: 'Planeamento e construção de software e plataformas digitais.', specialty: 'Engenharia de software' },
  { role: 'Design', name: 'Paulo António', initials: 'PA', text: 'Criação de experiências digitais e comunicação visual.', specialty: 'UX/UI e identidade visual' },
  { role: 'Marketing e Comunicação', name: 'Carla Sebastião', initials: 'CS', text: 'Estratégia de marca, conteúdos e comunicação digital.', specialty: 'Marketing e conteúdos' },
  { role: 'Suporte Técnico', name: 'Dário Francisco', initials: 'DF', text: 'Acompanhamento técnico, manutenção e assistência.', specialty: 'Infraestrutura e suporte' },
  { role: 'Departamento Administrativo', name: 'Helena Joaquim', initials: 'HJ', text: 'Organização administrativa e apoio às operações.', specialty: 'Gestão administrativa' }
]
function Brand() { return <Link to="/" className="brand"><span className="brand-mark">N<span>.</span></span><span>NEXORA<small>TECHNOLOGIES</small></span></Link> }
function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Início','/'],['Sobre nós','/sobre'],['Serviços','/servicos'],['Portefólio','/portfolio'],['Equipa','/equipa'],['Contactos','/contactos']]
  return <header className="header"><div className="container nav-wrap"><Brand/><nav className={open?'nav nav-open':'nav'}>{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="btn btn-small" to="/contactos" onClick={()=>setOpen(false)}>Pedir orçamento <ArrowUpRight size={15}/></Link></nav><button className="mobile-toggle" aria-label="Abrir menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
function Footer() { return <footer className="footer"><div className="container footer-grid"><div><Brand/><p className="footer-copy">A tecnologia que impulsiona o futuro. Criamos soluções digitais para negócios que querem evoluir.</p></div><div><h4>Explorar</h4><Link to="/sobre">Sobre nós</Link><Link to="/servicos">Serviços</Link><Link to="/portfolio">Portefólio</Link></div><div><h4>Contactos</h4><span><MapPin size={15}/> Maianga, Luanda, Angola</span><span><Phone size={15}/> +244 925 805 065</span><span><Mail size={15}/> contacto@nexora-tech.example</span></div><div><h4>Vamos conversar?</h4><p>Tem um projecto em mente? Estamos prontos para ouvir.</p><Link className="footer-cta" to="/contactos">Fale connosco <ArrowUpRight size={16}/></Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nexora Technologies. Todos os direitos reservados.</span><Link to="/admin">Acesso administrativo</Link></div><p className="demo-note">Empresa e contactos apresentados para fins demonstrativos.</p></footer> }
function Layout({children}:{children:React.ReactNode}) { return <><Header/>{children}<Footer/></> }
function SectionTitle({eyebrow,title,description}:{eyebrow:string,title:string,description?:string}) { return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div> }
function Home() { return <Layout><main><section className="hero"><div className="hero-glow"/><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow light"><Sparkles size={14}/> TECNOLOGIA • INOVAÇÃO • CRESCIMENTO</span><h1>A tecnologia certa para transformar as suas <em>ideias em realidade.</em></h1><p>Desenvolvemos tecnologia que simplifica processos, fortalece marcas e prepara empresas para o futuro.</p><div className="hero-actions"><Link className="btn" to="/contactos">Começar um projecto <ArrowRight size={17}/></Link><Link className="text-link light-link" to="/servicos">Conhecer soluções <ArrowUpRight size={16}/></Link></div><div className="hero-proof"><div className="proof-icon"><ShieldCheck/></div><span><b>Tecnologia com propósito</b><small>Soluções pensadas para resultados reais.</small></span></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><span className="core-n">N</span><span className="core-dot"/></div><div className="float-card card-code"><Code2/><span><b>Desenvolvimento</b><small>Ideias em movimento</small></span></div><div className="float-card card-growth"><Zap/><span><b>Inovação</b><small>Pronta para crescer</small></span></div><div className="art-caption">NEXORA DIGITAL ECOSYSTEM <span>01 / 04</span></div></div></div><div className="hero-bottom container"><span>CRIAMOS O QUE VEM A SEGUIR</span><div className="hero-line"/></div></section><section className="metrics-band"><div className="container metrics-grid"><div><b>2022</b><span>ANO DE FUNDAÇÃO</span></div><div><b>09</b><span>ÁREAS DE SERVIÇO</span></div><div><b>ANGOLA</b><span>MERCADO DE ACTUAÇÃO</span></div><div><b>MAIANGA</b><span>SEDE DA EMPRESA</span></div></div><p className="demo-note">Indicadores institucionais demonstrativos; não representam resultados comerciais.</p></section><section className="intro section"><div className="container intro-grid"><div><span className="eyebrow">QUEM SOMOS</span><h2>O futuro não se espera.<br/><em>Constrói-se.</em></h2></div><div><p className="lead">A Nexora Technologies é uma empresa de tecnologia e serviços digitais focada em ajudar organizações a evoluir através de soluções práticas, criativas e eficientes.</p><Link className="text-link" to="/sobre">Conheça a Nexora <ArrowUpRight size={16}/></Link></div></div></section><section className="section services-section"><div className="container"><SectionTitle eyebrow="O QUE FAZEMOS" title="Tecnologia para cada etapa do seu crescimento" description="Combinamos estratégia, criatividade e conhecimento técnico para responder aos desafios do seu negócio."/><div className="service-grid">{services.slice(0,6).map((s,i)=><article className="service-card" key={s.title}><div className="service-icon"><s.icon size={23}/></div><span className="service-number">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><Link to="/servicos" aria-label={'Saiba mais: '+s.title}><ArrowUpRight size={18}/></Link></article>)}</div><div className="center-action"><Link className="btn btn-outline" to="/servicos">Ver todos os serviços <ArrowRight size={16}/></Link></div></div></section><section className="statement"><div className="container statement-inner"><span className="eyebrow light">A NOSSA ABORDAGEM</span><h2>Mais do que tecnologia.<br/><em>Uma vantagem para o seu negócio.</em></h2><p>Do primeiro conceito à implementação, trabalhamos para que cada solução tenha utilidade, clareza e impacto.</p><Link className="btn btn-white" to="/contactos">Vamos criar algo? <ArrowRight size={16}/></Link></div></section><section className="section portfolio-preview"><div className="container"><SectionTitle eyebrow="PROJECTOS" title="Ideias que ganham forma" description="Uma amostra das áreas em que aplicamos criatividade e tecnologia."/><div className="project-grid">{projects.map((p,i)=><article className={'project-card '+p.color} key={p.name}><div className="project-visual"><div className="mock-window"><div className="mock-top"><i/><i/><i/></div><div className="mock-content"><span/><span/><b>{['NX / SHOP','NX / FLOW','NX / STUDIO'][i]}</b><div className="mock-blocks"><i/><i/><i/></div></div></div><span className="project-index">0{i+1}</span></div><div className="project-info"><div><small>{p.type}</small><h3>{p.name}</h3><p>{p.tag}</p></div><ArrowUpRight/></div></article>)}</div><p className="demo-note inline-note">Projectos ilustrativos para demonstração do conceito da marca.</p></div></section><section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow light">O PRÓXIMO PASSO COMEÇA AQUI</span><h2>Tem um desafio digital?</h2><p>Conte-nos a sua ideia. Vamos encontrar a solução certa.</p></div><Link className="btn btn-orange" to="/contactos">Solicitar orçamento <ArrowRight size={17}/></Link></div></section></main></Layout> }
function About() { return <Layout><PageHero eyebrow="SOBRE A NEXORA" title={<>Tecnologia com visão.<br/><em>Resultados com propósito.</em></>} text="Conhecimento, criatividade e compromisso para transformar a forma como os negócios trabalham e crescem."/><section className="section"><div className="container split-section"><div><span className="eyebrow">A NOSSA HISTÓRIA</span><h2>Construir hoje as possibilidades de amanhã.</h2></div><div><p className="lead">Fundada em 2022, na Maianga, em Luanda, a Nexora Technologies nasceu com a ambição de aproximar empresas das oportunidades criadas pela transformação digital.</p><p>Trabalhamos com uma visão integrada da tecnologia: compreendemos os desafios, desenhamos experiências e desenvolvemos ferramentas que ajudam as organizações a trabalhar melhor.</p><p>O nosso compromisso é tornar a inovação mais acessível, útil e alinhada com a realidade de cada negócio.</p></div></div></section><section className="section values-section"><div className="container"><SectionTitle eyebrow="O QUE NOS MOVE" title="Princípios que orientam cada projecto"/><div className="value-grid">{[['01','Inovação','Procuramos novas formas de resolver problemas reais.'],['02','Compromisso','Assumimos cada desafio com responsabilidade e transparência.'],['03','Colaboração','Construímos soluções em parceria com os nossos clientes.'],['04','Excelência','Valorizamos a qualidade em cada detalhe e entrega.']].map(v=><article className="value-card" key={v[0]}><span>{v[0]}</span><h3>{v[1]}</h3><p>{v[2]}</p></article>)}</div></div></section><section className="section"><div className="container facts-strip"><div><small>FUNDAÇÃO</small><b>2022</b></div><div><small>SEDE</small><b>Maianga, Luanda</b></div><div><small>ÁREA DE ACTUAÇÃO</small><b>Angola</b></div><div><small>SECTOR</small><b>Tecnologia e serviços digitais</b></div></div><div className="container mission-grid"><article><span className="eyebrow">A NOSSA MISSÃO</span><h3>Simplificar para transformar.</h3><p>Desenvolver soluções tecnológicas inovadoras que simplifiquem processos, potenciem negócios e contribuam para a transformação digital em Angola.</p></article><article><span className="eyebrow">A NOSSA VISÃO</span><h3>Ser referência pela confiança.</h3><p>Ser uma referência nacional na prestação de serviços tecnológicos e soluções digitais, reconhecida pela inovação, qualidade e confiança.</p></article></div></section></Layout> }
function PageHero({eyebrow,title,text}:{eyebrow:string,title:React.ReactNode,text:string}) { return <section className="page-hero"><div className="container"><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div></section> }
function Services() {
  const [items,setItems]=useState<{id:string;title:string;description:string;active:boolean}[]>([])
  useEffect(()=>{if(supabase)supabase.from('services').select('id,title,description,active').eq('active',true).order('sort_order').then(({data})=>{if(data)setItems(data)})},[])
  const visible=items.length?items:services.map((s,i)=>({id:String(i),title:s.title,description:s.text,active:true}))
  return <Layout><PageHero eyebrow="AS NOSSAS SOLUÇÕES" title={<>Ferramentas para<br/><em>fazer acontecer.</em></>} text="Serviços digitais integrados para simplificar operações, criar experiências e acelerar o crescimento."/><section className="section"><div className="container"><div className="service-grid service-grid-full">{visible.map((s,i)=>{const Icon=services[i%services.length].icon;return <article className="service-card" key={s.id}><div className="service-icon"><Icon size={23}/></div><span className="service-number">0{i+1}</span><h3>{s.title}</h3><p>{s.description}</p><Link to="/contactos" aria-label={'Pedir orçamento: '+s.title}>Pedir informações <ArrowUpRight size={16}/></Link></article>})}</div></div></section><section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow light">SOLUÇÃO À MEDIDA</span><h2>Não encontrou exactamente o que procura?</h2><p>Fale connosco sobre as necessidades específicas do seu negócio.</p></div><Link className="btn btn-orange" to="/contactos">Falar com a equipa <ArrowRight size={17}/></Link></div></section></Layout>
}
function Portfolio() {
  const [filter,setFilter]=useState('Todos')
  const [items,setItems]=useState<{id:string;title:string;category:string;description:string;active:boolean}[]>([])
  useEffect(()=>{if(supabase)supabase.from('projects').select('id,title,category,description,active').eq('active',true).order('sort_order').then(({data})=>{if(data)setItems(data)})},[])
  const visible=items.length?items.map(p=>({name:p.title,type:p.category,tag:p.description,color:p.category==='E-commerce'?'project-orange':p.category==='Sistemas'?'project-purple':'project-blue'})):projects
  const types=['Todos',...Array.from(new Set(visible.map(p=>p.type)))]
  const filtered=filter==='Todos'?visible:visible.filter(p=>p.type===filter)
  return <Layout><PageHero eyebrow="PORTFÓLIO" title={<>Tecnologia aplicada<br/><em>a desafios reais.</em></>} text="Conheça exemplos ilustrativos de soluções e experiências digitais que podemos desenvolver."/><section className="section"><div className="container"><div className="filter-row">{types.map(t=><button key={t} className={filter===t?'filter active':'filter'} onClick={()=>setFilter(t)}>{t}</button>)}</div><div className="project-grid">{filtered.map((p,i)=><article className={'project-card '+p.color} key={p.name}><div className="project-visual"><div className="mock-window"><div className="mock-top"><i/><i/><i/></div><div className="mock-content"><span/><span/><b>NEXORA / {p.type.toUpperCase()}</b><div className="mock-blocks"><i/><i/><i/></div></div></div><span className="project-index">0{i+1}</span></div><div className="project-info"><div><small>{p.type}</small><h3>{p.name}</h3><p>{p.tag}</p></div><ArrowUpRight/></div></article>)}</div>{!items.length&&<p className="demo-note inline-note">Nota: os projectos apresentados são conceitos demonstrativos, não trabalhos de clientes confirmados.</p>}</div></section></Layout>
}
function Team() { return <Layout><PageHero eyebrow="A NOSSA EQUIPA" title={<>Competências diferentes.<br/><em>Uma visão partilhada.</em></>} text="Uma estrutura multidisciplinar que reúne estratégia, tecnologia, criatividade e acompanhamento."/><section className="section"><div className="container"><div className="team-grid">{team.map((m,i)=><article className="team-card" key={m.role}><div className="team-avatar"><span>{m.initials}</span><small>0{i+1}</small></div><h3>{m.name}</h3><b className="team-role">{m.role}</b><p>{m.text}</p><small className="team-specialty">{m.specialty}</small></article>)}</div><p className="demo-note inline-note">Perfis e nomes fictícios para demonstração da estrutura organizacional; não representam colaboradores reais.</p></div></section></Layout> }
function Contact() { const [form,setForm]=useState({name:'',email:'',phone:'',service:'',message:''}); const [status,setStatus]=useState(''); const [busy,setBusy]=useState(false); const change=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>setForm({...form,[e.target.name]:e.target.value}); async function submit(e:React.FormEvent){e.preventDefault();setStatus('');if(!supabase){setStatus('A recepção online ainda não está activa. Configure o Supabase para enviar o pedido. Pode contactar-nos por telefone ou WhatsApp.');return}setBusy(true);const {error}=await supabase.from('contact_requests').insert([{name:form.name,email:form.email,phone:form.phone,service:form.service,message:form.message}]);setBusy(false);if(error){setStatus('Não foi possível enviar neste momento. Tente novamente ou contacte-nos por telefone.')}else{setStatus('Pedido enviado com sucesso. A nossa equipa entrará em contacto.');setForm({name:'',email:'',phone:'',service:'',message:''})}} return <Layout><PageHero eyebrow="CONTACTOS" title={<>Vamos transformar<br/><em>a sua ideia.</em></>} text="Partilhe o seu desafio connosco. A nossa equipa está disponível para conversar sobre a solução ideal."/><section className="section"><div className="container contact-grid"><div className="contact-details"><span className="eyebrow">FALE CONNOSCO</span><h2>Estamos a um passo de começar.</h2><p>Escolha o canal mais conveniente ou envie-nos uma mensagem através do formulário.</p><div className="contact-item"><span><Phone/></span><div><small>Telefone / WhatsApp</small><b>+244 925 805 065</b></div></div><div className="contact-item"><span><Mail/></span><div><small>Email</small><b>contacto@nexora-tech.example</b></div></div><div className="contact-item"><span><MapPin/></span><div><small>Localização</small><b>Maianga, Luanda, Angola</b></div></div><a className="btn btn-outline whatsapp-link" href="https://wa.me/244925805065" target="_blank" rel="noreferrer">Conversar pelo WhatsApp <ArrowUpRight size={16}/></a></div><form className="contact-form" onSubmit={submit}><h3>Envie o seu pedido</h3><p>Os campos assinalados são de preenchimento obrigatório.</p><label>Nome completo<input required name="name" value={form.name} onChange={change} placeholder="Como se chama?"/></label><div className="form-row"><label>Email<input required type="email" name="email" value={form.email} onChange={change} placeholder="nome@empresa.com"/></label><label>Telefone<input name="phone" value={form.phone} onChange={change} placeholder="+244 ..."/></label></div><label>Serviço pretendido<select required name="service" value={form.service} onChange={change}><option value="">Seleccione um serviço</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Outro / Consultoria</option></select></label><label>Conte-nos sobre o projecto<textarea required rows={5} name="message" value={form.message} onChange={change} placeholder="Descreva brevemente o que precisa..."/></label><button className="btn" disabled={busy}>{busy?'A enviar...':'Enviar pedido'} <Send size={16}/></button>{status&&<p className="form-status" role="status">{status}</p>}{!isSupabaseConfigured&&<small className="form-hint">Modo de configuração: o formulário será activado após ligar o projecto ao Supabase.</small>}</form></div></section></Layout> }
function AdminLogin() { const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const [loading,setLoading]=useState(false);const navigate=useNavigate();async function login(e:React.FormEvent){e.preventDefault();if(!supabase){setError('Configure as variáveis do Supabase para activar a autenticação.');return}setLoading(true);const {error}=await supabase.auth.signInWithPassword({email,password});setLoading(false);if(error)setError('Credenciais inválidas ou acesso não autorizado.');else navigate('/admin/dashboard')}return <div className="admin-page"><Link to="/" className="admin-back">← Voltar ao website</Link><form className="login-card" onSubmit={login}><Brand/><div className="login-icon"><LockKeyhole/></div><h1>Painel administrativo</h1><p>Acesso reservado à equipa autorizada da Nexora.</p><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@empresa.com"/></label><label>Palavra-passe<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="A sua palavra-passe"/></label><button className="btn" disabled={loading}>{loading?'A autenticar...':'Entrar'} <ArrowRight size={16}/></button>{error&&<p className="form-status">{error}</p>}{!isSupabaseConfigured&&<small className="form-hint">Área desactivada até configurar o Supabase e criar um utilizador autorizado.</small>}</form></div> }
type AdminTab = 'overview' | 'requests' | 'services' | 'projects'
type RequestRow = {id:number;name:string;email:string;phone:string|null;service:string;message:string;status:string;created_at:string}
type ServiceRow = {id:string;title:string;description:string;active:boolean;sort_order:number}
type ProjectRow = {id:string;title:string;category:string;description:string;active:boolean;sort_order:number}
function AdminDashboard() {
  const [user,setUser]=useState('')
  const [tab,setTab]=useState<AdminTab>('overview')
  const [requests,setRequests]=useState<RequestRow[]>([])
  const [serviceRows,setServiceRows]=useState<ServiceRow[]>([])
  const [projectRows,setProjectRows]=useState<ProjectRow[]>([])
  const [loading,setLoading]=useState(true)
  const [message,setMessage]=useState('')
  const [editing,setEditing]=useState<string|null>(null)
  const [title,setTitle]=useState('')
  const [description,setDescription]=useState('')
  const [category,setCategory]=useState('Websites')
  const navigate=useNavigate()
  async function loadData(){
    if(!supabase)return
    setLoading(true)
    const [r,s,p]=await Promise.all([
      supabase.from('contact_requests').select('*').order('created_at',{ascending:false}),
      supabase.from('services').select('*').order('sort_order'),
      supabase.from('projects').select('*').order('sort_order')
    ])
    if(r.error||s.error||p.error)setMessage('Não foi possível carregar todos os dados. Confirme se executou o schema.sql no Supabase.')
    setRequests((r.data||[]) as RequestRow[])
    setServiceRows((s.data||[]) as ServiceRow[])
    setProjectRows((p.data||[]) as ProjectRow[])
    setLoading(false)
  }
  useEffect(()=>{
    if(!supabase){navigate('/admin');return}
    let active=true
    supabase.auth.getUser().then(async({data})=>{
      if(!active)return
      if(!data.user){navigate('/admin');return}
      const {data:admin}=await supabase.from('admin_users').select('user_id').eq('user_id',data.user.id).maybeSingle()
      if(!active)return
      if(!admin){await supabase.auth.signOut();navigate('/admin')}
      else {setUser(data.user.email||'Administrador');void loadData()}
    })
    return()=>{active=false}
  },[navigate])
  async function logout(){await supabase?.auth.signOut();navigate('/admin')}
  async function updateRequest(id:number,status:string){
    if(!supabase)return
    const {error}=await supabase.from('contact_requests').update({status}).eq('id',id)
    setMessage(error?'Não foi possível actualizar o pedido.':'Estado do pedido actualizado.')
    if(!error)await loadData()
  }
  async function deleteRequest(id:number){
    if(!supabase||!window.confirm('Eliminar definitivamente este pedido?'))return
    const {error}=await supabase.from('contact_requests').delete().eq('id',id)
    setMessage(error?'Não foi possível eliminar o pedido.':'Pedido eliminado.')
    if(!error)await loadData()
  }
  function beginEdit(row?:ServiceRow|ProjectRow){
    setEditing(row?.id||'new');setTitle(row?.title||'');setDescription(row?.description||'')
    if(row&&'category'in row)setCategory(row.category)
  }
  async function saveCatalog(kind:'services'|'projects'){
    if(!supabase||!title.trim()||!description.trim())return
    const payload=kind==='services'
      ? {title:title.trim(),description:description.trim(),active:true,sort_order:editing==='new'?serviceRows.length+1:serviceRows.find(x=>x.id===editing)?.sort_order||1}
      : {title:title.trim(),description:description.trim(),category,active:true,sort_order:editing==='new'?projectRows.length+1:projectRows.find(x=>x.id===editing)?.sort_order||1}
    const query=editing==='new'?supabase.from(kind).insert(payload):supabase.from(kind).update(payload).eq('id',editing)
    const {error}=await query
    setMessage(error?'Não foi possível guardar. Verifique as permissões e os campos.':'Registo guardado com sucesso.')
    setEditing(null);setTitle('');setDescription('')
    if(!error)await loadData()
  }
  async function toggleCatalog(kind:'services'|'projects',id:string,active:boolean){
    if(!supabase)return
    const {error}=await supabase.from(kind).update({active:!active}).eq('id',id)
    setMessage(error?'Não foi possível alterar o estado.':'Estado actualizado.')
    if(!error)await loadData()
  }
  async function removeCatalog(kind:'services'|'projects',id:string){
    if(!supabase||!window.confirm('Eliminar este registo?'))return
    const {error}=await supabase.from(kind).delete().eq('id',id)
    setMessage(error?'Não foi possível eliminar.':'Registo eliminado.')
    if(!error)await loadData()
  }
  const navItems:[AdminTab,string][]=[['overview','Visão geral'],['requests','Pedidos de contacto'],['services','Serviços'],['projects','Portefólio']]
  return <div className="dashboard">
    <aside className="dash-sidebar"><Brand/><span className="dash-label">GESTÃO DO WEBSITE</span><div className="dash-nav">{navItems.map(([key,label])=><button key={key} className={tab===key?'selected':''} onClick={()=>{setTab(key);setMessage('')}}>{key==='overview'?<LayoutDashboard size={17}/>:key==='requests'?<Mail size={17}/>:key==='services'?<BriefcaseBusiness size={17}/>:<Monitor size={17}/>} {label}</button>)}</div><button className="dash-logout" onClick={logout}><LogOut size={16}/> Terminar sessão</button></aside>
    <main className="dash-main">
      <div className="dash-top"><div><small>PAINEL ADMINISTRATIVO</small><h1>{navItems.find(x=>x[0]===tab)?.[1]}</h1></div><span>{user}</span></div>
      {message&&<p className="admin-message" role="status">{message}</p>}
      {loading?<p>A carregar dados...</p>:null}
      {tab==='overview'&&<><div className="dash-cards"><article><Mail/><small>Pedidos recebidos</small><b>{requests.length}</b></article><article><BriefcaseBusiness/><small>Serviços registados</small><b>{serviceRows.length}</b></article><article><Monitor/><small>Projectos registados</small><b>{projectRows.length}</b></article></div><section className="requests-table"><h2>Pedidos recentes</h2>{requests.slice(0,5).length===0?<p>Ainda não existem pedidos registados.</p>:<div className="table-scroll"><table><thead><tr><th>Nome</th><th>Email</th><th>Serviço</th><th>Estado</th><th>Data</th></tr></thead><tbody>{requests.slice(0,5).map(r=><tr key={r.id}><td>{r.name}</td><td>{r.email}</td><td>{r.service}</td><td>{r.status}</td><td>{new Date(r.created_at).toLocaleDateString('pt-PT')}</td></tr>)}</tbody></table></div>}</section></>}
      {tab==='requests'&&<section className="requests-table"><h2>Gestão de pedidos de contacto</h2>{requests.length===0?<p>Não existem pedidos.</p>:<div className="table-scroll"><table><thead><tr><th>Contacto</th><th>Serviço / mensagem</th><th>Estado</th><th>Recebido</th><th>Acções</th></tr></thead><tbody>{requests.map(r=><tr key={r.id}><td><b>{r.name}</b><br/>{r.email}<br/>{r.phone||'Sem telefone'}</td><td><b>{r.service}</b><br/><span className="request-message">{r.message}</span></td><td><select value={r.status} onChange={e=>void updateRequest(r.id,e.target.value)}><option value="novo">Novo</option><option value="em_analise">Em análise</option><option value="respondido">Respondido</option><option value="arquivado">Arquivado</option></select></td><td>{new Date(r.created_at).toLocaleString('pt-PT')}</td><td><button className="danger-action" onClick={()=>void deleteRequest(r.id)}>Eliminar</button></td></tr>)}</tbody></table></div>}</section>}
      {(tab==='services'||tab==='projects')&&<section className="requests-table"><div className="admin-section-head"><h2>{tab==='services'?'Serviços publicados':'Projectos do portefólio'}</h2><button className="btn btn-small" onClick={()=>beginEdit()}>+ Adicionar</button></div>
        {editing!==null&&<form className="catalog-form" onSubmit={e=>{e.preventDefault();void saveCatalog(tab)}}><h3>{editing==='new'?'Novo registo':'Editar registo'}</h3><label>Nome / título<input required value={title} onChange={e=>setTitle(e.target.value)}/></label>{tab==='projects'&&<label>Categoria<select value={category} onChange={e=>setCategory(e.target.value)}><option>Websites</option><option>E-commerce</option><option>Sistemas</option><option>Aplicações</option><option>Marketing</option></select></label>}<label>Descrição<textarea required rows={3} value={description} onChange={e=>setDescription(e.target.value)}/></label><div className="admin-form-actions"><button className="btn btn-small" type="submit">Guardar</button><button className="filter" type="button" onClick={()=>setEditing(null)}>Cancelar</button></div></form>}
        <div className="admin-catalog-list">{(tab==='services'?serviceRows:projectRows).map(row=><article className="admin-catalog-item" key={row.id}><div><b>{row.title}</b><p>{row.description}</p><small>{tab==='projects'?(row as ProjectRow).category:'Serviço'} · {row.active?'Publicado':'Oculto'}</small></div><div className="admin-item-actions"><button onClick={()=>beginEdit(row)}>Editar</button><button onClick={()=>void toggleCatalog(tab,row.id,row.active)}>{row.active?'Ocultar':'Publicar'}</button><button className="danger-action" onClick={()=>void removeCatalog(tab,row.id)}>Eliminar</button></div></article>)}</div>
      </section>}
      <p className="form-hint">As alterações ficam guardadas no Supabase. Para que os registos sejam apresentados nas páginas públicas, a base de dados e o website devem estar configurados com o mesmo projecto.</p>
    </main>
  </div>
}
function NotFound(){return <Layout><div className="not-found"><span>404</span><h1>Página não encontrada</h1><Link className="btn" to="/">Voltar ao início <ArrowRight/></Link></div></Layout>}
export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/sobre" element={<About/>}/><Route path="/servicos" element={<Services/>}/><Route path="/portfolio" element={<Portfolio/>}/><Route path="/equipa" element={<Team/>}/><Route path="/contactos" element={<Contact/>}/><Route path="/admin" element={<AdminLogin/>}/><Route path="/admin/dashboard" element={<AdminDashboard/>}/><Route path="*" element={<NotFound/>}/></Routes>}
