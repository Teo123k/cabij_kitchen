import YieldReview from '../YieldReview.jsx';

export default { title: 'Kitchen/Recipe yield review', component: YieldReview, args: { onChange: () => {} } };
export const Empty = {};
export const Measured = {
  args: {
    profile: {
      usable: { grams: 850, basis: 'measured', source: 'Sample batch log' },
      portion_g: 125,
      same_scope: true,
      reviewed: true
    }
  }
};
