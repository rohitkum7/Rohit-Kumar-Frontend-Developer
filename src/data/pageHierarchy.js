export default pageHierarchy = [
  // level 1
  {
    id: "home",
    label: "Home",
    level: 1,
    parent: null,
  },

  //   level 2
  {
    id: "about",
    label: "About",
    level: 2,
    parent: "home",
  },
  {
    id: "services",
    label: "Services",
    level: 2,
    parent: "home",
  },
  {
    id: "blog",
    label: "Blog",
    level: 2,
    parent: "home",
  },
  {
    id: "contact",
    label: "Contact",
    level: 2,
    parent: "home",
  },
  // Level 3 - Services
  {
    id: "service-1",
    label: "Service Detail 1",
    level: 3,
    parent: "services",
  },
  {
    id: "service-2",
    label: "Service Detail 2",
    level: 3,
    parent: "services",
  },

  // Level 3 - Blog
  {
    id: "blog-1",
    label: "Blog Post 1",
    level: 3,
    parent: "blog",
  },
  {
    id: "blog-2",
    label: "Blog Post 2",
    level: 3,
    parent: "blog",
  },
  {
    id: "author",
    label: "Author Page",
    level: 3,
    parent: "blog",
  },

  // Level 3 - Contact
  {
    id: "location",
    label: "Location Info",
    level: 3,
    parent: "contact",
  },
  {
    id: "support",
    label: "Support Page",
    level: 3,
    parent: "contact",
  },
];
