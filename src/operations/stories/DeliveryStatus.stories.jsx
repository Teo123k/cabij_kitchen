import SlackSchedule from '../SlackSchedule.jsx';
import { buildPlan } from '../engine.js';
import { sampleEvent } from '../fixtures/sample.js';

const sample = sampleEvent();
export default {
  title: 'Kitchen/Delivery',
  component: SlackSchedule,
  args: { plan: buildPlan(sample.project, sample.versions, 'demo-kitchen'), canApprove: false }
};
export const SampleHandoff = {};
