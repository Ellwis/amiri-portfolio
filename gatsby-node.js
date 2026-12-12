exports.onCreatePage = ({ page, actions }) => {
  if (page.path === '/') {
    actions.createPage({ ...page, path: '/en/' });
  }
};
