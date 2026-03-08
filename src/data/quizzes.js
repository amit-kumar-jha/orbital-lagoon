export const quizzes = {
    basics: [
        {
            question: 'What does CRM stand for?',
            options: ['Customer Retention Model', 'Customer Relationship Management', 'Client Revenue Metrics', 'Cloud Resource Manager'],
            correct: 1,
            explanation: 'CRM = Customer Relationship Management — a strategy and technology for managing all customer interactions.',
        },
        {
            question: 'Who founded Salesforce?',
            options: ['Jeff Bezos', 'Bill Gates', 'Marc Benioff', 'Larry Ellison'],
            correct: 2,
            explanation: 'Marc Benioff founded Salesforce in 1999 with the revolutionary "No Software" vision.',
        },
        {
            question: 'What is multi-tenant architecture?',
            options: [
                'Each customer gets their own server',
                'One software instance shared by multiple customers with isolated data',
                'Multiple software versions running simultaneously',
                'A system that only supports multiple languages',
            ],
            correct: 1,
            explanation: 'Multi-tenant means all customers share the same software instance, but their data is completely isolated — like apartments in a building.',
        },
        {
            question: 'How many major releases does Salesforce have per year?',
            options: ['1', '2', '3', '4'],
            correct: 2,
            explanation: 'Salesforce has 3 releases per year: Spring, Summer, and Winter.',
        },
        {
            question: 'Which of these is NOT a Salesforce Cloud product?',
            options: ['Sales Cloud', 'Service Cloud', 'Weather Cloud', 'Marketing Cloud'],
            correct: 2,
            explanation: 'Weather Cloud doesn\'t exist! The main clouds are Sales, Service, Marketing, Commerce, Experience, and Platform.',
        },
        {
            question: 'What does SaaS stand for?',
            options: ['Software and a Service', 'Software as a Service', 'System as a Solution', 'Simple Application and Service'],
            correct: 1,
            explanation: 'SaaS = Software as a Service — software delivered over the internet, paid via subscription.',
        },
        {
            question: 'Where can you check Salesforce system status?',
            options: ['status.salesforce.com', 'trust.salesforce.com', 'health.salesforce.com', 'monitor.salesforce.com'],
            correct: 1,
            explanation: 'trust.salesforce.com is the official Salesforce Trust site showing real-time system status.',
        },
        {
            question: 'What is a Salesforce "Org"?',
            options: [
                'A department within Salesforce Inc.',
                'An organization\'s unique Salesforce instance/environment',
                'A type of user license',
                'An organizational chart feature',
            ],
            correct: 1,
            explanation: 'An Org is your company\'s specific Salesforce environment — your own dedicated space in the cloud.',
        },
    ],
    'data-model': [
        {
            question: 'What is a Salesforce Object?',
            options: ['A report type', 'A dashboard component', 'A database table storing data', 'A type of workflow'],
            correct: 2,
            explanation: 'An Object is like a database table — it stores a specific type of data (e.g., Accounts, Contacts).',
        },
        {
            question: 'What suffix do custom fields and objects have?',
            options: ['_custom', '__c', '_sf', '.custom'],
            correct: 1,
            explanation: 'Custom objects and fields always end with __c (double underscore c) in their API names.',
        },
        {
            question: 'In a Master-Detail relationship, what happens if the parent is deleted?',
            options: [
                'Child records are preserved',
                'Child records are also deleted',
                'Child records become orphaned',
                'Nothing happens',
            ],
            correct: 1,
            explanation: 'In Master-Detail, child records are tightly coupled — if the parent is deleted, all children are deleted too.',
        },
        {
            question: 'What is a Junction Object?',
            options: [
                'An object that stores automation rules',
                'An object with two Master-Detail relationships for many-to-many',
                'A temporary object for data migration',
                'An object that connects reports to dashboards',
            ],
            correct: 1,
            explanation: 'A Junction Object has 2 Master-Detail relationships, creating a many-to-many relationship between two objects.',
        },
        {
            question: 'Which field type is calculated and read-only?',
            options: ['Picklist', 'Text Area', 'Formula', 'Auto Number'],
            correct: 2,
            explanation: 'Formula fields are read-only and automatically calculate their value based on other fields.',
        },
        {
            question: 'What tool provides a visual map of your data model?',
            options: ['Report Builder', 'Schema Builder', 'Flow Builder', 'Dashboard Designer'],
            correct: 1,
            explanation: 'Schema Builder is a visual drag-and-drop tool for viewing and creating objects, fields, and relationships.',
        },
        {
            question: 'Which relationship type enables Roll-Up Summary fields?',
            options: ['Lookup', 'Master-Detail', 'Hierarchical', 'Self-referencing'],
            correct: 1,
            explanation: 'Only Master-Detail relationships support Roll-Up Summary fields on the parent object.',
        },
    ],
    security: [
        {
            question: 'What are the 4 levels of Salesforce security (broadest to most specific)?',
            options: [
                'User, Role, Profile, Permission',
                'Organization, Object, Field, Record',
                'Login, Access, View, Edit',
                'Admin, Manager, User, Guest',
            ],
            correct: 1,
            explanation: 'The 4 levels are: Organization (broadest) → Object → Field → Record (most specific).',
        },
        {
            question: 'How many Profiles can a user have?',
            options: ['Unlimited', 'Up to 5', 'Exactly 1', 'At least 2'],
            correct: 2,
            explanation: 'Each user has exactly one Profile — it sets their baseline permissions.',
        },
        {
            question: 'What does OWD control?',
            options: [
                'Object-Wide Display settings',
                'Default field-level security',
                'Baseline record sharing/visibility',
                'Login IP restrictions',
            ],
            correct: 2,
            explanation: 'OWD (Organization-Wide Defaults) sets the baseline sharing level for records of each object.',
        },
        {
            question: 'Which of the following is NOT an OWD option?',
            options: ['Private', 'Public Read Only', 'Public Read/Write', 'Public Full Access'],
            correct: 3,
            explanation: 'The OWD options are: Private, Public Read Only, Public Read/Write, and Controlled by Parent. There is no "Public Full Access".',
        },
        {
            question: 'Permission Sets are used to:',
            options: [
                'Replace a user\'s Profile',
                'Add additional permissions on top of a Profile',
                'Remove permissions from a Profile',
                'Set login hours',
            ],
            correct: 1,
            explanation: 'Permission Sets layer additional permissions on top of a user\'s Profile — they extend access, never restrict it.',
        },
        {
            question: 'The Role Hierarchy grants which type of access?',
            options: ['Edit access downward', 'Read access upward', 'Read access downward', 'Full access bidirectionally'],
            correct: 2,
            explanation: 'Users higher in the Role Hierarchy gain read access (and optionally edit) to records owned by users below them.',
        },
    ],
    automation: [
        {
            question: 'Which automation tool does Salesforce recommend as the primary solution?',
            options: ['Workflow Rules', 'Process Builder', 'Flows', 'Apex Triggers'],
            correct: 2,
            explanation: 'Salesforce recommends Flows (Flow Builder) as the go-to automation tool. Others are in maintenance mode.',
        },
        {
            question: 'What type of Flow creates user-facing interactive wizards?',
            options: ['Record-Triggered Flow', 'Screen Flow', 'Scheduled Flow', 'Auto-Launched Flow'],
            correct: 1,
            explanation: 'Screen Flows present interactive screens/forms to users — perfect for guided wizards and data entry.',
        },
        {
            question: 'What are Governor Limits?',
            options: [
                'Admin approval requirements',
                'Resource limits enforced by Salesforce on each transaction',
                'Limits on the number of users',
                'Storage capacity limits',
            ],
            correct: 1,
            explanation: 'Governor Limits are runtime limits (e.g., 100 SOQL queries per transaction) that prevent any one tenant from hogging resources.',
        },
        {
            question: 'What does Trigger.new contain?',
            options: [
                'All records in the database',
                'The new or updated records being processed',
                'The user who triggered the action',
                'A list of validation errors',
            ],
            correct: 1,
            explanation: 'Trigger.new is a list of the new versions of records being inserted or updated in the current transaction.',
        },
        {
            question: 'What is the Salesforce automation golden rule?',
            options: [
                'Always use code',
                'Clicks, not code — try declarative first',
                'Never automate critical processes',
                'Use third-party tools',
            ],
            correct: 1,
            explanation: '"Clicks, not code!" — always try to solve with declarative tools (Flows) before resorting to Apex code.',
        },
    ],
    reports: [
        {
            question: 'Which report format is like a pivot table?',
            options: ['Tabular', 'Summary', 'Matrix', 'Joined'],
            correct: 2,
            explanation: 'Matrix reports group data by both rows AND columns — just like a spreadsheet pivot table.',
        },
        {
            question: 'How many components can a dashboard have?',
            options: ['10', '15', '20', '25'],
            correct: 2,
            explanation: 'A single Salesforce dashboard can contain up to 20 components.',
        },
        {
            question: 'What is a Dynamic Dashboard?',
            options: [
                'A dashboard that updates in real-time',
                'A dashboard that shows data based on the viewing user\'s access',
                'A dashboard with interactive charts',
                'A dashboard built with Lightning Web Components',
            ],
            correct: 1,
            explanation: 'Dynamic Dashboards display data based on the viewing user\'s access level — each person sees their own relevant data.',
        },
        {
            question: 'Which report format has NO grouping?',
            options: ['Summary', 'Matrix', 'Tabular', 'Joined'],
            correct: 2,
            explanation: 'Tabular reports are simple flat lists with no grouping — like a basic spreadsheet.',
        },
    ],
    'sales-cloud': [
        {
            question: 'What happens during Lead Conversion?',
            options: [
                'The Lead is deleted',
                'An Account, Contact, and optionally an Opportunity are created',
                'The Lead becomes a Case',
                'The Lead is archived',
            ],
            correct: 1,
            explanation: 'Lead Conversion creates up to 3 records: Account + Contact + (optionally) Opportunity.',
        },
        {
            question: 'What is Web-to-Lead?',
            options: [
                'A web browser for Salesforce',
                'A feature to create leads from website forms',
                'A lead scoring algorithm',
                'An email template for leads',
            ],
            correct: 1,
            explanation: 'Web-to-Lead generates HTML form code that captures submissions and creates Lead records directly in Salesforce.',
        },
        {
            question: 'What do Opportunity Stages represent?',
            options: [
                'Customer satisfaction levels',
                'Steps in the sales process from prospecting to close',
                'Employee performance ratings',
                'Product categories',
            ],
            correct: 1,
            explanation: 'Opportunity Stages map the sales process: Prospecting → Qualification → Proposal → Negotiation → Closed Won/Lost.',
        },
        {
            question: 'What is a Price Book?',
            options: [
                'A financial report',
                'A collection of products with specific prices',
                'A cost tracking tool',
                'An invoice generator',
            ],
            correct: 1,
            explanation: 'Price Books contain collections of products with their prices, which can be linked to Opportunities.',
        },
    ],
    'service-cloud': [
        {
            question: 'What is a Case in Salesforce?',
            options: [
                'A type of report',
                'A project management tool',
                'A record representing a customer issue/question',
                'A type of user license',
            ],
            correct: 2,
            explanation: 'A Case represents a customer\'s issue, question, or piece of feedback that needs to be resolved.',
        },
        {
            question: 'Email-to-Case does what?',
            options: [
                'Sends email campaigns',
                'Creates Case records from incoming emails',
                'Converts emails to contacts',
                'Generates email templates',
            ],
            correct: 1,
            explanation: 'Email-to-Case automatically creates Case records from incoming customer emails.',
        },
        {
            question: 'What does Omni-Channel do?',
            options: [
                'Manages social media channels',
                'Routes work items to available agents based on capacity/skills',
                'Creates marketing channels',
                'Manages TV channel subscriptions',
            ],
            correct: 1,
            explanation: 'Omni-Channel intelligently routes work items (cases, chats, etc.) to the right available agent in real-time.',
        },
    ],
    admin: [
        {
            question: 'Can users be deleted in Salesforce?',
            options: ['Yes, by any admin', 'Yes, only by Salesforce support', 'No, only deactivated', 'Yes, after 30 days'],
            correct: 2,
            explanation: 'Users cannot be deleted — only deactivated (or frozen). This preserves data integrity and audit trails.',
        },
        {
            question: 'Data Import Wizard supports up to how many records?',
            options: ['10,000', '50,000', '500,000', '5,000,000'],
            correct: 1,
            explanation: 'Data Import Wizard handles up to 50,000 records. For more, use Data Loader (up to 5 million).',
        },
        {
            question: 'How long does the Recycle Bin retain deleted records?',
            options: ['7 days', '15 days', '30 days', '90 days'],
            correct: 1,
            explanation: 'The Recycle Bin keeps deleted records for 15 days before they are permanently (hard) deleted.',
        },
        {
            question: 'What is a Change Set?',
            options: [
                'A collection of field changes in a record',
                'A tool to deploy metadata from sandbox to production',
                'A version control system',
                'A set of changes to user permissions',
            ],
            correct: 1,
            explanation: 'Change Sets are used to deploy metadata (customizations, configurations) from one org to another — typically sandbox → production.',
        },
        {
            question: 'Which sandbox type contains no data, only metadata?',
            options: ['Full', 'Partial Copy', 'Developer', 'Production Mirror'],
            correct: 2,
            explanation: 'Developer and Developer Pro sandboxes contain only metadata (no data). Partial Copy and Full include some or all data.',
        },
        {
            question: 'What is AppExchange?',
            options: [
                'A mobile app store',
                'Salesforce\'s marketplace for pre-built apps and components',
                'An API management tool',
                'A code exchange platform',
            ],
            correct: 1,
            explanation: 'AppExchange is Salesforce\'s marketplace where you can find pre-built apps, components, and consulting services.',
        },
    ],
};

export const getQuiz = (moduleId) => quizzes[moduleId] || [];
