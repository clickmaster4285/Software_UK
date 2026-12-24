// data/service-hubs.js
// The 4 parent pages below and their child service pages. One source for the
// child breadcrumbs (visible and schema), the hub cards on the parent pages and
// the pages that must not show a UK address.
export const serviceHubs = [
  {
    path: '/machine-learning-ml',
    name: 'Machine Learning',
    children: [
      {
        slug: 'predictive-analytics',
        name: 'Predictive Analytics',
        summary: 'Use past data to estimate demand, risk and customer behaviour.',
      },
      {
        slug: 'recommendation-systems',
        name: 'Recommendation Systems',
        summary: 'Suggest products and content that suit each user.',
      },
      {
        slug: 'model-training-optimization',
        name: 'Model Training and Optimisation',
        summary: 'Train, test and improve machine learning models.',
      },
    ],
  },
  {
    path: '/nlp-computer-vision',
    name: 'NLP and Computer Vision',
    children: [
      {
        slug: 'nlp',
        name: 'Natural Language Processing',
        summary: 'Sort, search and extract information from text.',
      },
      {
        slug: 'speech-recognition',
        name: 'Speech Recognition',
        summary: 'Turn spoken audio into text your software can use.',
      },
      {
        slug: 'computer-vision',
        name: 'Computer Vision',
        summary: 'Help software find and recognise objects in images.',
      },
      {
        slug: 'image-processing',
        name: 'Image Processing',
        summary: 'Build software that cleans, changes and prepares images.',
      },
      {
        slug: 'video-analytics',
        name: 'Video Analytics',
        summary: 'Find objects, movement and events in video.',
      },
    ],
  },
  {
    path: '/data-services',
    name: 'Data Services',
    children: [
      {
        slug: 'data-science-analytics',
        name: 'Data Science and Analytics',
        summary: 'Study your data and answer business questions.',
      },
      {
        slug: 'business-intelligence',
        name: 'Business Intelligence',
        summary: 'Get clear dashboards and reports your teams can trust.',
      },
      {
        slug: 'data-engineering',
        name: 'Data Engineering',
        summary: 'Build pipelines that move and prepare your data.',
      },
      {
        slug: 'data-warehousing',
        name: 'Data Warehousing',
        summary: 'Bring data from many systems into one place for reporting.',
      },
    ],
  },
  {
    path: '/cloud-and-devops',
    name: 'Cloud and DevOps',
    children: [
      {
        slug: 'devops-services',
        name: 'DevOps Services',
        summary: 'Improve how your team releases and runs software.',
      },
      {
        slug: 'cicd-pipeline-setup',
        name: 'CI/CD Pipeline Setup',
        summary: 'Automate how your software is built, tested and released.',
      },
      {
        slug: 'containerization',
        name: 'Containerisation',
        summary: 'Package your app so it runs the same way everywhere.',
      },
      {
        slug: 'infrastructure-as-code',
        name: 'Infrastructure as Code',
        summary: 'Manage your cloud setup with code, not manual steps.',
      },
    ],
  },
];

export function getServiceHub(parentPath) {
  return serviceHubs.find((hub) => hub.path === parentPath) || null;
}

/** { name, path, parent: { name, path } } for a child page path, or null. */
export function getHubChild(path) {
  const normalized = String(path || '').replace(/\/+$/, '');
  for (const hub of serviceHubs) {
    const child = hub.children.find((c) => `${hub.path}/${c.slug}` === normalized);
    if (child) {
      return { name: child.name, path: normalized, parent: { name: hub.name, path: hub.path } };
    }
  }
  return null;
}
