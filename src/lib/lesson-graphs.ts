/**
 * The website's graph recipes, a course at a time. The website keeps one table for all of them; here a
 * course's are loaded with its lessons, so opening the app never reads two hundred graphs.
 *
 * scripts/graph-card-pin.mjs fails when a copied recipe file is missing from this table.
 */
import type { GraphModel } from './curriculum/types';

type Recipes = Record<number, GraphModel>;

const LOADERS: Record<string, () => Promise<Record<string, unknown>[]>> = {
  'alternative-investments': () => Promise.all([import('./pathway/graph/recipes/alternativeInvestments'), import('./pathway/graph/recipes/alternativeInvestments2'), import('./pathway/graph/recipes/alternativeInvestments3'), import('./pathway/graph/recipes/alternativeInvestments4')]),
  'applied-accounting': () => Promise.all([import('./pathway/graph/recipes/appliedAccounting'), import('./pathway/graph/recipes/appliedAccounting2'), import('./pathway/graph/recipes/appliedAccounting3')]),
  'behavioral-finance': () => Promise.all([import('./pathway/graph/recipes/behavioralFinance'), import('./pathway/graph/recipes/behavioralFinance2')]),
  'business-strategy': () => Promise.all([import('./pathway/graph/recipes/businessStrategy'), import('./pathway/graph/recipes/businessStrategy2'), import('./pathway/graph/recipes/businessStrategy3'), import('./pathway/graph/recipes/businessStrategy4')]),
  'corporate-finance': () => Promise.all([import('./pathway/graph/recipes/corporateFinance'), import('./pathway/graph/recipes/corporateFinance2'), import('./pathway/graph/recipes/corporateFinance3')]),
  'financial-analytics': () => Promise.all([import('./pathway/graph/recipes/financialAnalytics'), import('./pathway/graph/recipes/financialAnalytics2'), import('./pathway/graph/recipes/financialAnalytics3'), import('./pathway/graph/recipes/financialAnalytics4')]),
  'global-economics': () => Promise.all([import('./pathway/graph/recipes/globalEconomics'), import('./pathway/graph/recipes/globalEconomics2')]),
  'personal-finance': () => Promise.all([import('./pathway/graph/recipes/personalFinance'), import('./pathway/graph/recipes/personalFinance2')]),
  'quantitative-analysis': () => Promise.all([import('./pathway/graph/recipes/quantitativeAnalysis'), import('./pathway/graph/recipes/quantitativeAnalysis2'), import('./pathway/graph/recipes/quantitativeAnalysis3')]),
  'risk-management': () => Promise.all([import('./pathway/graph/recipes/riskManagement'), import('./pathway/graph/recipes/riskManagement2'), import('./pathway/graph/recipes/riskManagement3'), import('./pathway/graph/recipes/riskManagement4')]),
  'wealth-management': () => Promise.all([import('./pathway/graph/recipes/wealthManagement'), import('./pathway/graph/recipes/wealthManagement2'), import('./pathway/graph/recipes/wealthManagement3')]),
};

/** Every graph in a course, by lesson. Never rejects: a course without them still opens. */
export async function loadGraphs(courseId: string): Promise<Recipes> {
  try {
    const files = (await LOADERS[courseId]?.()) ?? [];
    return Object.assign({}, ...files.flatMap((f) => Object.values(f))) as Recipes;
  } catch (error) {
    if (typeof __DEV__ !== 'undefined' && __DEV__) console.warn(`[graphs] ${courseId} did not load; its lessons open without them`, error);
    return {};
  }
}
