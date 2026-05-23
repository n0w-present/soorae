import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  CodeOutlined,
  CustomerServiceOutlined,
  GlobalOutlined,
  LaptopOutlined,
  MailOutlined,
  ProjectOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  ToolOutlined,
} from '@ant-design/icons'
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  Descriptions,
  Divider,
  Layout,
  Row,
  Space,
  Tag,
  Timeline,
  Typography,
} from 'antd'
import './App.css'

const { Header, Content, Footer } = Layout
const { Title, Paragraph, Text } = Typography

const email = '2nowpresent@gmail.com'

const services = [
  {
    icon: <LaptopOutlined />,
    title: '업무시스템 구축',
    description:
      '내부 업무 흐름에 맞춘 관리 시스템, 관리자 페이지, 업무 자동화 도구를 설계하고 구현합니다.',
    points: ['관리자 페이지', '업무 자동화', '데이터 관리'],
  },
  {
    icon: <CodeOutlined />,
    title: '홈페이지 구축',
    description:
      '회사 소개, 서비스 소개, 랜딩 페이지 등 목적에 맞는 반응형 홈페이지를 제작합니다.',
    points: ['기업 홈페이지', '서비스 소개', '모바일 최적화'],
  },
  {
    icon: <ToolOutlined />,
    title: '운영 및 유지보수',
    description:
      '오픈 이후에도 기능 개선, 콘텐츠 업데이트, 장애 대응을 꾸준히 지원합니다.',
    points: ['기능 개선', '운영 지원', '장애 대응'],
  },
]

const projects = [
  {
    title: '렌트카 실시간 예약 시스템',
    client: '굿타임 렌터카',
    url: 'https://goodtimerent.kr/',
    description:
      '차량 안내부터 실시간 예약 흐름까지 연결되는 렌트카 서비스 홈페이지와 예약 시스템입니다.',
    tags: ['예약 시스템', '서비스 홈페이지', '모바일 대응'],
  },
  {
    title: '수능영어 강사 홈페이지 및 수업 시스템',
    client: '빡쌤',
    url: 'https://bbakssem.kr/',
    description:
      '강의 소개, 클래스 운영, 수강 후기, FAQ 흐름을 갖춘 교육 서비스 홈페이지 및 수업 운영 시스템입니다.',
    tags: ['교육 플랫폼', '클래스 운영', '콘텐츠 관리'],
  },
]

const strengths = [
  {
    icon: <SafetyCertificateOutlined />,
    title: '성실한 책임감',
    text: '작은 요청도 흐름과 영향도를 살펴 안정적으로 처리합니다.',
  },
  {
    icon: <CustomerServiceOutlined />,
    title: '현실적인 소통',
    text: '고객의 업무 언어를 기준으로 필요한 기능과 우선순위를 정리합니다.',
  },
  {
    icon: <RocketOutlined />,
    title: '실용적인 결과',
    text: '보여주기식 기능보다 실제 운영에 도움이 되는 산출물을 만듭니다.',
  },
]

function App() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#2563eb',
          colorInfo: '#0891b2',
          colorSuccess: '#16a34a',
          borderRadius: 8,
          fontFamily:
            'Inter, Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
        components: {
          Button: {
            controlHeight: 44,
            borderRadius: 8,
            fontWeight: 700,
          },
          Card: {
            borderRadiusLG: 8,
          },
        },
      }}
    >
      <Layout className="site-shell">
        <Header className="site-header">
          <button
            className="brand"
            type="button"
            onClick={() => scrollTo('home')}
            aria-label="홈으로 이동"
          >
            <span className="brand-mark">수</span>
            <span>주식회사 수래</span>
          </button>
          <nav className="nav-links" aria-label="주요 메뉴">
            <button type="button" onClick={() => scrollTo('about')}>
              소개
            </button>
            <button type="button" onClick={() => scrollTo('services')}>
              서비스
            </button>
            <button type="button" onClick={() => scrollTo('projects')}>
              사례
            </button>
            <button type="button" onClick={() => scrollTo('process')}>
              진행 방식
            </button>
            <button type="button" onClick={() => scrollTo('contact')}>
              문의
            </button>
          </nav>
        </Header>

        <Content>
          <section className="hero-section" id="home">
            <div className="section-inner hero-grid">
              <div className="hero-copy">
                <Tag color="blue" className="hero-tag">
                  IT 서비스 · 업무시스템 · 홈페이지
                </Tag>
                <Title level={1}>주식회사 수래</Title>
                <Paragraph className="hero-lead">
                  근면 성실하게 고객 IT 서비스를 책임집니다.
                </Paragraph>
                <Paragraph className="hero-text">
                  수래는 업무시스템과 홈페이지를 구축하고 운영하는 IT 서비스
                  파트너입니다. 고객의 실제 업무를 이해하고, 필요한 기능을
                  안정적으로 구현합니다.
                </Paragraph>
                <Space size="middle" wrap className="hero-actions">
                  <Button
                    type="primary"
                    size="large"
                    icon={<ArrowRightOutlined />}
                    onClick={() => scrollTo('services')}
                  >
                    서비스 보기
                  </Button>
                  <Button
                    size="large"
                    icon={<MailOutlined />}
                    href={`mailto:${email}`}
                  >
                    문의하기
                  </Button>
                </Space>
              </div>

              <div className="hero-visual" aria-label="수래 서비스 요약 이미지">
                <div className="visual-toolbar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="visual-body">
                  <div className="visual-panel primary-panel">
                    <Text strong>업무시스템</Text>
                    <div className="metric-row">
                      <span>요구사항 정리</span>
                      <strong>01</strong>
                    </div>
                    <div className="metric-row">
                      <span>구축 및 검수</span>
                      <strong>02</strong>
                    </div>
                    <div className="metric-row">
                      <span>운영 지원</span>
                      <strong>03</strong>
                    </div>
                  </div>
                  <div className="visual-panel accent-panel">
                    <CheckCircleOutlined />
                    <Text strong>성실한 운영 파트너</Text>
                  </div>
                  <div className="visual-bars">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="content-section" id="about">
            <div className="section-inner split-section">
              <div>
                <Text className="section-kicker">About Surae</Text>
                <Title level={2}>필요한 시스템을 현실적으로 만듭니다.</Title>
              </div>
              <div className="section-copy">
                <Paragraph>
                  주식회사 수래는 고객의 업무 환경과 운영 방식을 먼저
                  이해합니다. 그 위에 업무시스템, 홈페이지, 운영 지원을
                  연결해 실제로 쓰이는 IT 서비스를 제공합니다.
                </Paragraph>
                <Paragraph>
                  화려한 표현보다 정확한 정리, 꾸준한 실행, 책임 있는 대응을
                  중요하게 생각합니다.
                </Paragraph>
              </div>
            </div>
          </section>

          <section className="content-section tinted-section" id="services">
            <div className="section-inner">
              <div className="section-heading">
                <Text className="section-kicker">Services</Text>
                <Title level={2}>주요 사업 분야</Title>
                <Paragraph>
                  업무에 맞는 시스템과 회사의 얼굴이 되는 홈페이지를 함께
                  설계하고 운영합니다.
                </Paragraph>
              </div>

              <Row gutter={[20, 20]}>
                {services.map((service) => (
                  <Col xs={24} md={8} key={service.title}>
                    <Card className="service-card" bordered={false}>
                      <div className="card-icon">{service.icon}</div>
                      <Title level={3}>{service.title}</Title>
                      <Paragraph>{service.description}</Paragraph>
                      <div className="tag-row">
                        {service.points.map((point) => (
                          <Tag key={point}>{point}</Tag>
                        ))}
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          </section>

          <section className="content-section">
            <div className="section-inner">
              <Row gutter={[20, 20]}>
                {strengths.map((strength) => (
                  <Col xs={24} md={8} key={strength.title}>
                    <div className="strength-item">
                      <div className="strength-icon">{strength.icon}</div>
                      <Title level={3}>{strength.title}</Title>
                      <Paragraph>{strength.text}</Paragraph>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </section>

          <section className="content-section tinted-section" id="projects">
            <div className="section-inner">
              <div className="section-heading">
                <Text className="section-kicker">Project References</Text>
                <Title level={2}>구축 레퍼런스</Title>
                <Paragraph>
                  실제 운영되는 서비스 홈페이지와 업무 흐름이 있는 시스템을
                  구축한 경험을 바탕으로 프로젝트를 진행합니다.
                </Paragraph>
              </div>

              <Row gutter={[20, 20]}>
                {projects.map((project) => (
                  <Col xs={24} md={12} key={project.title}>
                    <Card className="project-card" bordered={false}>
                      <div className="project-card-top">
                        <div className="card-icon">
                          <ProjectOutlined />
                        </div>
                        <Tag color="blue">{project.client}</Tag>
                      </div>
                      <Title level={3}>{project.title}</Title>
                      <Paragraph>{project.description}</Paragraph>
                      <div className="tag-row">
                        {project.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                      <Button
                        className="project-link"
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        icon={<GlobalOutlined />}
                      >
                        사이트 보기
                      </Button>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          </section>

          <section className="content-section process-section" id="process">
            <div className="section-inner process-grid">
              <div>
                <Text className="section-kicker">Process</Text>
                <Title level={2}>진행 방식</Title>
                <Paragraph>
                  시작부터 운영까지 필요한 단계를 명확히 나누어 진행합니다.
                </Paragraph>
              </div>
              <Timeline
                className="process-timeline"
                items={[
                  {
                    color: 'blue',
                    children: (
                      <>
                        <Text strong>상담</Text>
                        <p>현재 상황과 필요한 결과물을 확인합니다.</p>
                      </>
                    ),
                  },
                  {
                    color: 'cyan',
                    children: (
                      <>
                        <Text strong>요구사항 정리</Text>
                        <p>기능, 화면, 운영 범위를 구체화합니다.</p>
                      </>
                    ),
                  },
                  {
                    color: 'green',
                    children: (
                      <>
                        <Text strong>구축 및 검수</Text>
                        <p>개발 후 실제 사용 흐름 기준으로 확인합니다.</p>
                      </>
                    ),
                  },
                  {
                    color: 'gray',
                    children: (
                      <>
                        <Text strong>운영 지원</Text>
                        <p>오픈 이후 개선과 유지보수를 지원합니다.</p>
                      </>
                    ),
                  },
                ]}
              />
            </div>
          </section>

          <section className="content-section contact-section" id="contact">
            <div className="section-inner contact-box">
              <div>
                <Text className="section-kicker">Contact</Text>
                <Title level={2}>프로젝트 문의</Title>
                <Paragraph>
                  업무시스템, 홈페이지 구축 및 운영 문의를 이메일로 보내주세요.
                  확인 후 필요한 내용을 정리해 답변드리겠습니다.
                </Paragraph>
                <Button
                  type="primary"
                  size="large"
                  icon={<MailOutlined />}
                  href={`mailto:${email}`}
                >
                  이메일 보내기
                </Button>
              </div>
              <Descriptions
                className="contact-details"
                bordered
                column={1}
                size="middle"
                items={[
                  {
                    key: 'company',
                    label: '회사명',
                    children: '주식회사 수래',
                  },
                  {
                    key: 'business',
                    label: '사업 분야',
                    children: 'IT 서비스, 업무시스템, 홈페이지 구축/운영',
                  },
                  {
                    key: 'registration',
                    label: '사업자등록번호',
                    children: '842-87-04003',
                  },
                  {
                    key: 'email',
                    label: '이메일',
                    children: (
                      <a href={`mailto:${email}`}>{email}</a>
                    ),
                  },
                ]}
              />
            </div>
          </section>
        </Content>

        <Footer className="site-footer">
          <div className="section-inner footer-inner">
            <span>주식회사 수래</span>
            <Divider type="vertical" />
            <span>IT 서비스 · 업무시스템 · 홈페이지 구축/운영</span>
          </div>
        </Footer>
      </Layout>
    </ConfigProvider>
  )
}

export default App
