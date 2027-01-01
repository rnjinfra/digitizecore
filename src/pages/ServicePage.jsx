
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Smartphone,
  ShoppingCart,
  LayoutDashboard,
  ShieldCheck,
  Code2,
  Building2,
  BriefcaseBusiness,
  GraduationCap,
  Hotel,
  Factory,
  Workflow,
  Database,
  BarChart3,
  RefreshCw,
  Users,
  ClipboardList,
  Package,
  TrendingUp,
  FileSpreadsheet,
  Settings,
  Clock,
  Search,
  Cloud,
  Lock,
  MessageSquare,
  Target,
  Headset,
  CalendarCheck,
  MonitorCheck,
  PieChart,
  FileChartColumn,
  Boxes,
  UserRoundCheck,
  BellRing,
  Calculator,
  Eye,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const industries = [
  { icon: Building2, name: 'Small & Medium Businesses' },
  { icon: BriefcaseBusiness, name: 'Professional Services' },
  { icon: Hotel, name: 'Hotels & Hospitality' },
  { icon: GraduationCap, name: 'Education & Training' },
  { icon: Factory, name: 'Manufacturing & Industries' },
  { icon: ShoppingCart, name: 'Retail & E-commerce' },
]

const serviceData = {
  'website-development': {
    label: 'Website Development',
    title: 'Website Development Services',
    heading: 'Professional Websites That Help Your Business Grow',
    description:
      'Build a strong digital presence with modern, responsive and user-friendly websites. DigitizeCore develops business websites, e-commerce platforms and custom web applications designed around your business goals.',
    meta:
      'DigitizeCore provides website development services across India, including business websites, e-commerce platforms and custom web applications.',
    overviewTitle: 'Websites Designed Around Your Business',
    overview:
      'Your website is often the first impression customers have of your business. We create digital experiences that communicate your value, showcase your services and make it easier for customers to connect with you.',
    offerings: [
      {
        icon: Globe,
        title: 'Business Websites',
        description:
          'Professional websites that introduce your business, showcase services and help potential customers connect with you.',
      },
      {
        icon: ShoppingCart,
        title: 'E-commerce Websites',
        description:
          'Online shopping platforms that help businesses display products, manage enquiries and build their online sales presence.',
      },
      {
        icon: LayoutDashboard,
        title: 'Custom Web Applications',
        description:
          'Browser-based applications designed to manage business activities, information and everyday operations.',
      },
      {
        icon: Smartphone,
        title: 'Landing Pages',
        description:
          'Focused landing pages for marketing campaigns, product promotions, lead generation and specific services.',
      },
    ],
    features: [
      'Responsive mobile, tablet and desktop design',
      'Modern and professional user interface',
      'Clear service and product presentation',
      'Contact and enquiry forms',
      'WhatsApp contact integration',
      'Search engine friendly page structure',
      'Fast-loading and optimised pages',
      'Secure HTTPS deployment',
      'Social media integration',
      'Website analytics integration',
    ],
    benefits: [
      {
        icon: ShieldCheck,
        title: 'Build Online Credibility',
        description:
          'Give potential customers a professional place to learn about your business, products and services.',
      },
      {
        icon: Target,
        title: 'Reach More Customers',
        description:
          'Make your business accessible online to customers across different locations.',
      },
      {
        icon: MessageSquare,
        title: 'Generate Enquiries',
        description:
          'Make it easier for visitors to contact your business through forms, calls and WhatsApp.',
      },
      {
        icon: TrendingUp,
        title: 'Grow Your Digital Presence',
        description:
          'Showcase your products, services and business strengths in one organised digital platform.',
      },
    ],
    industries,
    process: [
      ['Requirement Discussion', 'We understand your business, target customers, website goals and required features.'],
      ['Planning & Design', 'We plan the website structure, pages, content sections and visual design.'],
      ['Development', 'We build your website and implement the agreed functionality and integrations.'],
      ['Testing & Review', 'We check responsiveness, navigation, forms and overall website performance.'],
      ['Launch & Handover', 'After approval, we deploy the website and provide the agreed handover and support.'],
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    faqs: [
      {
        question: 'How much does website development cost?',
        answer:
          'The cost depends on the website type, number of pages, design requirements, features and integrations. We discuss your requirements and provide a suitable quotation.',
      },
      {
        question: 'How long does it take to develop a website?',
        answer:
          'The timeline depends on the size and complexity of the project. We share an estimated timeline after understanding your requirements.',
      },
      {
        question: 'Will my website work on mobile devices?',
        answer:
          'Yes. We develop responsive websites designed to work across mobile phones, tablets and desktop screens.',
      },
      {
        question: 'Will my website appear on Google?',
        answer:
          'We implement SEO-friendly website structures and on-page basics. Actual search rankings depend on many factors and cannot be guaranteed.',
      },
      {
        question: 'Do you provide website maintenance?',
        answer:
          'Maintenance and ongoing support can be discussed separately based on your website requirements and selected support package.',
      },
    ],
    ctaTitle: 'Ready to Build Your Business Website?',
    ctaDescription:
      'Tell us about your business and the website you have in mind. Let us discuss a digital solution that works for you.',
  },

  'business-automation': {
    label: 'Business Automation',
    title: 'Business Automation Services',
    heading: 'Make Your Business Work Smarter, Not Harder',
    description:
      'Reduce repetitive manual work, connect your business applications and streamline everyday operations through practical automation solutions designed around your workflows.',
    meta:
      'DigitizeCore provides business automation services, workflow automation, enquiry automation and business process integration across India.',
    overviewTitle: 'Automate Repetitive Workflows',
    overview:
      'Many businesses spend valuable time on repetitive activities such as data entry, enquiry handling, notifications and report preparation. We help simplify these processes through connected workflows and automation.',
    offerings: [
      {
        icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive business activities and connect different steps in your operational workflows.',
      },
      {
        icon: BellRing,
        title: 'Automated Notifications',
        description:
          'Send automatic alerts, reminders and updates when important business activities take place.',
      },
      {
        icon: RefreshCw,
        title: 'Application Integration',
        description:
          'Connect supported business applications so information can move between systems with less manual effort.',
      },
      {
        icon: FileChartColumn,
        title: 'Automated Reporting',
        description:
          'Generate and distribute routine business reports using connected data sources and workflows.',
      },
    ],
    features: [
      'Automated enquiry management',
      'Automatic email notifications',
      'Customer follow-up reminders',
      'Data transfer between applications',
      'Google Sheets automation',
      'Automated report generation',
      'Scheduled workflow execution',
      'Form submission automation',
      'Task assignment and notifications',
      'Workflow monitoring and error handling',
    ],
    benefits: [
      {
        icon: Clock,
        title: 'Save Valuable Time',
        description:
          'Reduce the time spent on repetitive tasks and allow your team to focus on important business activities.',
      },
      {
        icon: CheckCircle2,
        title: 'Reduce Manual Errors',
        description:
          'Standardise recurring processes and reduce mistakes caused by repeated manual data entry.',
      },
      {
        icon: TrendingUp,
        title: 'Improve Productivity',
        description:
          'Help employees complete routine processes more efficiently with connected workflows.',
      },
      {
        icon: Database,
        title: 'Better Information Flow',
        description:
          'Move information between supported applications and keep important business records organised.',
      },
    ],
    industries,
    process: [
      ['Workflow Analysis', 'We understand your existing processes and identify repetitive tasks.'],
      ['Automation Planning', 'We identify suitable tools, integrations and automation opportunities.'],
      ['Workflow Development', 'We configure and develop the agreed automation workflows.'],
      ['Testing & Validation', 'We test triggers, data flow, notifications and error handling.'],
      ['Deployment & Support', 'We deploy the workflows and discuss ongoing monitoring and maintenance.'],
    ],
    technologies: ['n8n', 'REST APIs', 'Webhooks', 'JavaScript', 'Google Sheets', 'Node.js', 'Email Integrations'],
    faqs: [
      {
        question: 'What is business automation?',
        answer:
          'Business automation uses software and connected workflows to handle repetitive tasks with less manual involvement.',
      },
      {
        question: 'Which business processes can be automated?',
        answer:
          'Enquiry handling, notifications, data entry, report preparation, customer follow-ups and supported application integrations are common examples.',
      },
      {
        question: 'Do I need to replace my existing software?',
        answer:
          'Not necessarily. We first check whether your existing software supports integrations through APIs, webhooks or other available methods.',
      },
      {
        question: 'Can automation work with Google Sheets?',
        answer:
          'Yes. Supported Google Sheets workflows can be used to organise records, update information and trigger other business processes.',
      },
      {
        question: 'Can automation be customised?',
        answer:
          'Yes. We design workflows according to your business process, available applications and specific requirements.',
      },
    ],
    ctaTitle: 'Ready to Simplify Your Business Operations?',
    ctaDescription:
      'Tell us about the repetitive work taking up your time. We will explore how automation can make your workflow more efficient.',
  },

  'business-dashboards': {
    label: 'Business Dashboards',
    title: 'Business Dashboard Development',
    heading: 'Turn Your Business Data Into Meaningful Insights',
    description:
      'Understand what is happening in your business with interactive dashboards, performance reports and visual analytics that help you monitor important business metrics.',
    meta:
      'DigitizeCore develops business dashboards, Power BI reports, KPI monitoring systems and business intelligence solutions.',
    overviewTitle: 'See Your Business Performance Clearly',
    overview:
      'Business information is often spread across spreadsheets and different applications. We help bring relevant information together into meaningful dashboards so you can understand performance and make informed decisions.',
    offerings: [
      {
        icon: BarChart3,
        title: 'Business Performance Dashboards',
        description:
          'Monitor sales, revenue, expenses and other important business performance indicators.',
      },
      {
        icon: PieChart,
        title: 'Interactive Power BI Reports',
        description:
          'Explore business information through interactive reports, filters and visualisations.',
      },
      {
        icon: Target,
        title: 'KPI Monitoring',
        description:
          'Track key performance indicators and understand progress towards business goals.',
      },
      {
        icon: FileChartColumn,
        title: 'Management Reports',
        description:
          'Organise important business information into structured reports for management review.',
      },
    ],
    features: [
      'Interactive charts and visualisations',
      'Sales and revenue monitoring',
      'Expense and profitability analysis',
      'KPI tracking and performance metrics',
      'Filterable business reports',
      'Data consolidation from supported sources',
      'Custom dashboard layouts',
      'Trend and comparison analysis',
      'Management reporting',
      'Dashboard refresh configuration',
    ],
    benefits: [
      {
        icon: Eye,
        title: 'Clear Business Visibility',
        description:
          'Understand important business metrics without manually checking multiple spreadsheets.',
      },
      {
        icon: Target,
        title: 'Monitor Business Goals',
        description:
          'Track key indicators and compare actual performance against your business objectives.',
      },
      {
        icon: TrendingUp,
        title: 'Identify Trends',
        description:
          'Understand patterns in sales, revenue, expenses and other business activities.',
      },
      {
        icon: Calculator,
        title: 'Make Informed Decisions',
        description:
          'Use organised business information to support planning and operational decisions.',
      },
    ],
    industries,
    process: [
      ['Business Understanding', 'We identify the business metrics and reports that matter to you.'],
      ['Data Assessment', 'We review available spreadsheets, databases and supported data sources.'],
      ['Dashboard Design', 'We plan the layout, charts, filters and performance indicators.'],
      ['Development & Validation', 'We build the dashboard and verify calculations and data accuracy.'],
      ['Delivery & Guidance', 'We deliver the dashboard and explain how to use and interpret it.'],
    ],
    technologies: ['Power BI', 'Excel', 'SQL', 'Power Query', 'DAX', 'Python', 'Google Sheets'],
    faqs: [
      {
        question: 'What is a business dashboard?',
        answer:
          'A business dashboard presents important business metrics and information through charts, indicators and reports in one place.',
      },
      {
        question: 'Can you create dashboards using Excel data?',
        answer:
          'Yes. We can work with suitable Excel files and other supported data sources to develop meaningful reports and dashboards.',
      },
      {
        question: 'Do you provide Power BI dashboards?',
        answer:
          'Yes. We can develop interactive Power BI dashboards based on your reporting and business intelligence requirements.',
      },
      {
        question: 'Can dashboards be customised?',
        answer:
          'Yes. Dashboard layouts, calculations, filters and visualisations can be designed around your reporting requirements.',
      },
      {
        question: 'Will my dashboard update automatically?',
        answer:
          'Automatic refresh depends on the data source, connectivity, refresh configuration and licensing. We discuss these requirements before implementation.',
      },
    ],
    ctaTitle: 'Ready to Understand Your Business Better?',
    ctaDescription:
      'Tell us what information you want to monitor. We will help you plan a dashboard that makes your business data easier to understand.',
  },

  'custom-business-systems': {
    label: 'Custom Business Systems',
    title: 'Custom Business Management Systems',
    heading: 'Business Systems Built Around the Way You Work',
    description:
      'Manage your business operations through custom digital systems designed around your processes. Bring information, activities and everyday management tasks into one organised solution.',
    meta:
      'DigitizeCore develops custom business management systems, inventory solutions, sales management applications and operational software.',
    overviewTitle: 'One System for Your Business Operations',
    overview:
      'Every business has its own way of working. Standard software may not always match your requirements. We develop customised systems that help organise your business information and support your day-to-day operations.',
    offerings: [
      {
        icon: Package,
        title: 'Inventory Management Systems',
        description:
          'Organise product records, stock information, inward and outward movements and inventory tracking.',
      },
      {
        icon: TrendingUp,
        title: 'Sales Management Systems',
        description:
          'Manage sales records, customer details, transactions and business performance information.',
      },
      {
        icon: Users,
        title: 'Employee Management Systems',
        description:
          'Organise employee records, assigned tasks, attendance information and operational activities.',
      },
      {
        icon: Settings,
        title: 'Custom Management Applications',
        description:
          'Build business applications for specific processes that require a customised digital solution.',
      },
    ],
    features: [
      'Centralised business records',
      'Role-based access where required',
      'Custom data entry forms',
      'Search and filtering functionality',
      'Inventory and stock tracking',
      'Sales and transaction records',
      'Operational reports',
      'User management',
      'Database-backed information storage',
      'Custom business workflows',
    ],
    benefits: [
      {
        icon: Database,
        title: 'Organised Business Information',
        description:
          'Keep important records organised instead of relying on disconnected files and manual registers.',
      },
      {
        icon: RefreshCw,
        title: 'Streamlined Operations',
        description:
          'Bring selected business activities into a structured digital management system.',
      },
      {
        icon: ShieldCheck,
        title: 'Controlled Access',
        description:
          'Organise user access according to the roles and permissions required by your business.',
      },
      {
        icon: BarChart3,
        title: 'Better Operational Visibility',
        description:
          'Use organised records and reports to understand important business activities.',
      },
    ],
    industries,
    process: [
      ['Requirement Analysis', 'We understand your current business processes, challenges and requirements.'],
      ['System Planning', 'We define modules, users, data structures and system functionality.'],
      ['System Development', 'We build the application and implement the agreed modules.'],
      ['Testing & Review', 'We test workflows, data handling, access controls and functionality.'],
      ['Deployment & Handover', 'We deploy the system and provide agreed guidance and support.'],
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'SQL', 'REST APIs'],
    faqs: [
      {
        question: 'What is a custom business management system?',
        answer:
          'It is a software application developed around a business specific workflow, such as inventory, sales, employees or operations.',
      },
      {
        question: 'Can you build a system based on our existing process?',
        answer:
          'Yes. We first understand your current process and then plan a suitable system around the agreed requirements.',
      },
      {
        question: 'Can multiple employees use the system?',
        answer:
          'Yes. Multi-user functionality and role-based access can be included depending on the project scope.',
      },
      {
        question: 'Can you add new modules later?',
        answer:
          'Additional modules and functionality can be planned as separate development phases, subject to the system architecture.',
      },
      {
        question: 'Will our business data be stored securely?',
        answer:
          'We consider access control, secure connections and appropriate data handling practices during development. Security requirements are discussed for each project.',
      },
    ],
    ctaTitle: 'Need a System Designed for Your Business?',
    ctaDescription:
      'Share your current business process and challenges. Let us explore a customised management solution for your operations.',
  },

  'crm-solutions': {
    label: 'CRM Solutions',
    title: 'CRM Solutions for Businesses',
    heading: 'Build Better Customer Relationships With CRM Solutions',
    description:
      'Organise customer information, manage enquiries, track follow-ups and improve customer communication through practical CRM solutions designed around your business requirements.',
    meta:
      'DigitizeCore provides CRM solutions, customer management systems, enquiry tracking and customised CRM development for businesses.',
    overviewTitle: 'Manage Every Customer Interaction Better',
    overview:
      'Customer information and enquiries can easily get scattered across calls, messages, spreadsheets and different applications. A suitable CRM solution helps organise customer records and gives your team a clearer view of every interaction.',
    offerings: [
      {
        icon: Users,
        title: 'Customer Management',
        description:
          'Maintain organised customer profiles, contact information and relevant interaction records.',
      },
      {
        icon: ClipboardList,
        title: 'Enquiry Management',
        description:
          'Record new enquiries, track their status and organise opportunities in a structured workflow.',
      },
      {
        icon: CalendarCheck,
        title: 'Follow-up Management',
        description:
          'Manage follow-up activities, reminders and customer communication schedules.',
      },
      {
        icon: BarChart3,
        title: 'CRM Reports & Insights',
        description:
          'Understand enquiry volumes, customer activity and sales pipeline information through reports.',
      },
    ],
    features: [
      'Centralised customer database',
      'Customer contact management',
      'Enquiry registration and tracking',
      'Lead status management',
      'Follow-up reminders',
      'Customer interaction history',
      'Sales pipeline tracking',
      'User and role management',
      'CRM reports and dashboards',
      'Custom fields and workflows',
    ],
    benefits: [
      {
        icon: Users,
        title: 'Organised Customer Records',
        description:
          'Keep customer details and interaction information organised in one accessible system.',
      },
      {
        icon: Clock,
        title: 'Timely Follow-ups',
        description:
          'Reduce the chances of missing important customer conversations and follow-up activities.',
      },
      {
        icon: Target,
        title: 'Better Enquiry Tracking',
        description:
          'Understand which enquiries are new, in progress, converted or awaiting follow-up.',
      },
      {
        icon: TrendingUp,
        title: 'Improved Sales Visibility',
        description:
          'Get a clearer view of customer activity and opportunities moving through your sales process.',
      },
    ],
    industries,
    process: [
      ['Customer Workflow Discussion', 'We understand how your business receives, manages and follows up with customers.'],
      ['CRM Planning', 'We identify required modules, customer fields, user roles and workflow stages.'],
      ['CRM Configuration & Development', 'We configure a suitable platform or develop custom CRM functionality.'],
      ['Testing & Validation', 'We verify customer records, follow-ups, permissions and reporting.'],
      ['Deployment & Training', 'We deploy the agreed solution and guide your team through its usage.'],
    ],
    technologies: ['CRM Platforms', 'React', 'Node.js', 'MongoDB', 'SQL', 'REST APIs', 'Workflow Automation'],
    faqs: [
      {
        question: 'What is a CRM system?',
        answer:
          'CRM stands for Customer Relationship Management. It helps businesses organise customer information, enquiries, interactions and follow-ups.',
      },
      {
        question: 'Do you provide ready-made CRM solutions?',
        answer:
          'We can help evaluate and configure suitable existing CRM platforms based on your requirements and can also discuss custom CRM development.',
      },
      {
        question: 'Can a CRM track customer enquiries?',
        answer:
          'Yes. Enquiries can be recorded, assigned and tracked through different stages of your business process.',
      },
      {
        question: 'Can CRM follow-ups be automated?',
        answer:
          'Supported follow-up reminders and notifications can be automated depending on the CRM platform and integrations selected.',
      },
      {
        question: 'Is a CRM suitable for small businesses?',
        answer:
          'Yes. Small businesses can use CRM solutions to organise customer details, manage enquiries and improve follow-up processes.',
      },
    ],
    ctaTitle: 'Ready to Organise Your Customer Management?',
    ctaDescription:
      'Tell us how you currently manage customers and enquiries. We will help you identify a suitable CRM solution.',
  },

  'data-analytics': {
    label: 'Data Analytics',
    title: 'Data Analytics Services',
    heading: 'Make Better Business Decisions With Data',
    description:
      'Transform raw business data into meaningful information. We help organise, clean, analyse and interpret data so your business can understand performance and identify opportunities.',
    meta:
      'DigitizeCore provides data analytics, data cleaning, Excel reporting, SQL analysis and business performance insights.',
    overviewTitle: 'Turn Raw Data Into Useful Information',
    overview:
      'Business data is valuable when it can be understood and used effectively. We help convert scattered and unstructured information into organised datasets, reports and meaningful business insights.',
    offerings: [
      {
        icon: Database,
        title: 'Data Cleaning & Preparation',
        description:
          'Improve data quality by identifying duplicates, missing values, inconsistencies and formatting issues.',
      },
      {
        icon: Search,
        title: 'Exploratory Data Analysis',
        description:
          'Explore datasets to understand patterns, relationships, variations and important observations.',
      },
      {
        icon: FileSpreadsheet,
        title: 'Excel & SQL Analysis',
        description:
          'Analyse business information using spreadsheets, queries and structured data processing.',
      },
      {
        icon: BarChart3,
        title: 'Business Reporting',
        description:
          'Present analysed information through clear reports, summaries and visual insights.',
      },
    ],
    features: [
      'Data collection and preparation',
      'Duplicate and missing value checks',
      'Data cleaning and formatting',
      'Excel and spreadsheet analysis',
      'SQL-based data extraction',
      'Exploratory data analysis',
      'Trend and comparison analysis',
      'Business performance reporting',
      'Visualisation and summaries',
      'Actionable observations',
    ],
    benefits: [
      {
        icon: Database,
        title: 'Improve Data Quality',
        description:
          'Organise and clean datasets to make information more consistent and useful.',
      },
      {
        icon: Search,
        title: 'Discover Important Patterns',
        description:
          'Identify trends, variations and relationships that may not be obvious in raw data.',
      },
      {
        icon: FileChartColumn,
        title: 'Simplify Reporting',
        description:
          'Convert large datasets into structured summaries and understandable reports.',
      },
      {
        icon: Target,
        title: 'Support Better Decisions',
        description:
          'Use data-based observations to support business planning and operational decisions.',
      },
    ],
    industries,
    process: [
      ['Data Understanding', 'We understand your business questions, data sources and expected outcomes.'],
      ['Data Collection', 'We review the available files, spreadsheets and supported data sources.'],
      ['Data Cleaning & Analysis', 'We prepare the data and perform relevant analysis based on the project scope.'],
      ['Reporting & Visualisation', 'We present findings through structured reports and visualisations.'],
      ['Review & Delivery', 'We explain the results and deliver the agreed reports and outputs.'],
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Power Query', 'Power BI'],
    faqs: [
      {
        question: 'What is data analytics?',
        answer:
          'Data analytics is the process of examining and interpreting data to understand patterns, trends and useful business information.',
      },
      {
        question: 'Can you analyse Excel files?',
        answer:
          'Yes. We can work with suitable Excel and CSV files to clean, organise and analyse business data.',
      },
      {
        question: 'What types of business data can be analysed?',
        answer:
          'Depending on the available data, analysis can include sales, revenue, expenses, customer activity, operations and other business metrics.',
      },
      {
        question: 'Do you provide visual reports?',
        answer:
          'Yes. We can prepare structured reports and visualisations using suitable tools such as Excel and Power BI.',
      },
      {
        question: 'Can data analytics help small businesses?',
        answer:
          'Yes. Even simple analysis of sales, expenses and customer information can help small businesses understand their performance.',
      },
    ],
    ctaTitle: 'Ready to Get More Value From Your Data?',
    ctaDescription:
      'Tell us what business information you have and what you want to understand. Let us explore the right analytics solution.',
  },
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="max-w-3xl">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
        {label}
      </span>
      <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
          {description}
        </p>
      )}
    </div>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const service = serviceData[slug]

  useEffect(() => {
    if (!service) return

    document.title = `${service.title} | DigitizeCore`

    let description = document.querySelector('meta[name="description"]')

    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }

    description.content = service.meta
  }, [service])

  if (!service) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0c1423] px-6 text-center text-white">
          <h1 className="text-3xl font-bold">Service Not Found</h1>
          <p className="mt-4 text-slate-400">
            The service page you are looking for does not exist.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
          >
            Return to Homepage <ArrowRight size={18} />
          </Link>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#0c1423] text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:py-36">
          <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#B94725]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 sm:text-sm">
              <Link to="/" className="transition hover:text-blue-400">
                DigitizeCore
              </Link>
              <span>/</span>
              <span className="text-blue-400">{service.label}</span>
            </div>

            <div className="max-w-4xl">
              <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-300 sm:text-sm">
                Digital Transformation Solutions
              </span>

              <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                {service.heading}
              </h1>

              <p className="mt-7 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
                {service.description}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
                >
                  Discuss Your Project <ArrowRight size={19} />
                </a>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 px-7 py-4 font-semibold text-slate-300 transition hover:bg-white/5"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="border-y border-white/10 bg-[#111a2b] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label={`About ${service.label}`}
              title={service.overviewTitle}
              description={service.overview}
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {service.offerings.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-white/10 bg-[#0c1423] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:p-8"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                      <Icon size={27} />
                    </div>

                    <h3 className="mt-6 text-xl font-semibold sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                label="What We Deliver"
                title="Features Designed Around Your Requirements"
                description={`We focus on practical functionality, usability and reliability. Every ${service.label.toLowerCase()} project is planned according to the agreed business requirements.`}
              />

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-400/15 bg-blue-500/5 p-5">
                <ShieldCheck className="mt-1 shrink-0 text-blue-400" size={24} />
                <p className="text-sm leading-7 text-slate-300">
                  We discuss the project scope, required functionality and implementation approach before development begins.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#111a2b] p-4"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-blue-400"
                  />
                  <span className="text-sm leading-6 text-slate-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[#111a2b] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="Business Benefits"
              title="Technology That Creates Practical Business Value"
              description="Our goal is not simply to introduce technology. It is to help businesses improve the way they manage information, processes and everyday activities."
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.benefits.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#0c1423] p-6 transition hover:border-blue-500/40"
                  >
                    <Icon size={29} className="text-blue-400" />

                    <h3 className="mt-5 text-lg font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="Industries We Serve"
              title="Supporting Businesses Across Industries"
              description="We work with different types of businesses to understand their requirements and identify suitable digital solutions."
            />

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {service.industries.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 text-center transition hover:border-blue-500/40"
                  >
                    <Icon size={28} className="mx-auto text-blue-400" />
                    <h3 className="mt-4 text-xs font-semibold leading-5 text-slate-200 sm:text-sm">
                      {item.name}
                    </h3>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-y border-white/10 bg-[#111a2b] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              label="Our Working Process"
              title="A Clear Process From Planning to Delivery"
              description="We follow a structured approach to understand your requirements, develop the solution and deliver the agreed functionality."
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {service.process.map((item, index) => (
                <div
                  key={item[0]}
                  className="relative rounded-2xl border border-white/10 bg-[#0c1423] p-6"
                >
                  <span className="text-3xl font-bold text-blue-400/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="mt-5 text-lg font-semibold">
                    {item[0]}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center gap-3">
              <Code2 size={29} className="shrink-0 text-blue-400" />
              <h2 className="text-2xl font-bold sm:text-3xl">
                Technologies & Tools
              </h2>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
              We work with suitable modern technologies and tools based on the project requirements, integration needs and long-term maintainability.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {service.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-xl border border-white/10 bg-[#111a2b] px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-blue-500/40 hover:text-white"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-[#111a2b] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              label="Frequently Asked Questions"
              title={`${service.label} FAQs`}
              description="Find answers to common questions about our services and project approach."
            />

            <div className="mt-10 space-y-4">
              {service.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-white/10 bg-[#0c1423] p-5 transition open:border-blue-500/30 sm:p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-200">
                    <span>{faq.question}</span>
                    <span className="shrink-0 text-xl text-blue-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-slate-400 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-[#111a2b] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative">
              <ShieldCheck size={40} className="mx-auto text-blue-400" />

              <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                {service.ctaTitle}
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                {service.ctaDescription}
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-500"
              >
                Start Your Project <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
