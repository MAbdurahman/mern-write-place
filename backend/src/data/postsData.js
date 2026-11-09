const postsData = [

   {
      title: 'Getting Started with Semantic HTML',
      excerpt: 'Learn how semantic HTML improves accessibility, structure, and SEO.',
      content:
         'Semantic HTML uses meaningful elements such as header, main, article, section, nav, and footer. These elements make your content easier for browsers, search engines, and assistive technologies to understand.',
      category: 'html',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['html', 'semantic-html', 'accessibility'],
      readCount: 0
   },
   {
      title: 'HTML Forms: A Practical Beginner Guide',
      excerpt: 'Build accessible and useful forms with labels, inputs, validation, and buttons.',
      content:
         'HTML forms collect user input through elements such as form, input, textarea, select, and button. Always pair fields with labels and choose the correct input type for a better user experience.',
      category: 'html',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['html', 'forms', 'web-development'],
      readCount: 0
   },

   {
      title: 'Understanding CSS Flexbox',
      excerpt: 'Use Flexbox to create responsive layouts with less CSS.',
      content:
         'Flexbox is a one-dimensional layout system that helps you align and distribute items in rows or columns. Common properties include display flex, justify-content, align-items, flex-wrap, and gap.',
      category: 'css',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['css', 'flexbox', 'responsive-design'],
      readCount: 0
   },
   {
      title: 'CSS Grid Layout for Modern Pages',
      excerpt: 'Create flexible page layouts using rows, columns, and grid areas.',
      content:
         'CSS Grid is ideal for two-dimensional layouts. You can define columns and rows, control spacing with gap, and place elements precisely using grid-template-areas or line numbers.',
      category: 'css',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['css', 'css-grid', 'layouts'],
      readCount: 0
   },

   {
      title: 'JavaScript Array Methods You Should Know',
      excerpt: 'A quick guide to map, filter, reduce, find, and more.',
      content:
         'Array methods make JavaScript data manipulation cleaner and easier. Use map to transform values, filter to select values, reduce to calculate a result, and find to retrieve the first matching item.',
      category: 'javascript',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['javascript', 'arrays', 'es6'],
      readCount: 0
   },
   {
      title: 'Understanding JavaScript Async Await',
      excerpt: 'Write asynchronous JavaScript that is easier to read and maintain.',
      content:
         'Async and await provide a clean way to work with promises. Mark a function as async, then use await to pause execution until a promise resolves or rejects inside a try and catch block.',
      category: 'javascript',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['javascript', 'async-await', 'promises'],
      readCount: 0
   },

   {
      title: 'React Components and Props Explained',
      excerpt: 'Understand reusable React components and how data flows through props.',
      content:
         'React applications are built from components. Props let parent components pass data to child components, helping you create reusable and predictable user interface elements.',
      category: 'react',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['react', 'components', 'props'],
      readCount: 0
   },
   {
      title: 'Managing State with React Hooks',
      excerpt: 'Use useState and useEffect to manage component state and side effects.',
      content:
         'React hooks let functional components manage state and lifecycle behavior. useState stores changing values, while useEffect is useful for fetching data, subscriptions, and other side effects.',
      category: 'react',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['react', 'hooks', 'usestate', 'useeffect'],
      readCount: 0
   },

   {
      title: 'Building an Express Server with Node.js',
      excerpt: 'Create a simple Express server and define your first API route.',
      content:
         'Express is a lightweight Node.js framework for web servers and APIs. Start by creating an app, adding middleware, defining routes, and listening on a port.',
      category: 'nodejs',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['nodejs', 'express', 'api'],
      readCount: 0
   },
   {
      title: 'Node.js Environment Variables with dotenv',
      excerpt: 'Keep secrets and environment-specific configuration out of your source code.',
      content:
         'Environment variables let your Node.js application use different configuration values without hardcoding them. The dotenv package loads values from a local environment file into process.env.',
      category: 'nodejs',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['nodejs', 'dotenv', 'environment-variables'],
      readCount: 0
   },

   {
      title: 'MongoDB Documents and Collections',
      excerpt: 'Understand the basics of MongoDB databases, collections, and documents.',
      content:
         'MongoDB stores data as flexible JSON-like documents inside collections. Unlike relational tables, documents in the same collection can have different structures when your application needs flexibility.',
      category: 'mongodb',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['mongodb', 'database', 'nosql'],
      readCount: 0
   },
   {
      title: 'Using Mongoose Models and Schemas',
      excerpt: 'Define validation rules and interact with MongoDB using Mongoose.',
      content:
         'Mongoose schemas describe the structure and validation rules for MongoDB documents. Models created from schemas provide methods for creating, finding, updating, and deleting records.',
      category: 'mongodb',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['mongodb', 'mongoose', 'nodejs'],
      readCount: 0
   },

   {
      title: 'Essential Git Commands for Beginners',
      excerpt: 'Learn the Git commands needed to track, commit, and share code changes.',
      content:
         'Start with git init, git status, git add, and git commit. Use git log to inspect history and git branch to manage separate lines of development.',
      category: 'git',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['git', 'version-control', 'developer-tools'],
      readCount: 0
   },
   {
      title: 'How to Resolve Git Merge Conflicts',
      excerpt: 'A practical process for identifying, resolving, and committing merge conflicts.',
      content:
         'Merge conflicts occur when Git cannot automatically combine changes. Review the conflict markers, choose or combine the intended code, remove the markers, stage the file, and complete the merge commit.',
      category: 'git',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['git', 'merge-conflicts', 'collaboration'],
      readCount: 0
   },

   {
      title: 'Getting Started with GitHub Repositories',
      excerpt: 'Create repositories, push local code, and collaborate with other developers.',
      content:
         'GitHub repositories host your project files and Git history online. After creating a repository, connect your local project with a remote URL and push your commits.',
      category: 'github',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['github', 'repositories', 'git'],
      readCount: 0
   },
   {
      title: 'Using Pull Requests for Code Review',
      excerpt: 'Improve collaboration by reviewing changes before merging them into a branch.',
      content:
         'A pull request proposes changes from one branch into another. It gives teammates a place to review code, leave comments, request changes, and approve a merge.',
      category: 'github',
      coverImage: {
         public_id: '',
         url: ''
      },
      views: 0,
      likes: [],
      author: 'REPLACE_WITH_USER_ID',
      status: 'published',
      tags: ['github', 'pull-requests', 'code-review'],
      readCount: 0
   }
   ];


export default postsData;