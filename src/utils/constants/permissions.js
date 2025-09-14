// rbac.js
import { ACTIONS } from './actions.js';

export const ROLES = ['admin', 'manager', 'engineer', 'viewer'];

export const PERMISSIONS = {
  admin: {
    teams:    [ACTIONS.READ, ACTIONS.WRITE, ACTIONS.MODIFY, ACTIONS.DELETE],
    projects: [ACTIONS.READ, ACTIONS.WRITE, ACTIONS.MODIFY, ACTIONS.DELETE],
    providers:[ACTIONS.READ, ACTIONS.WRITE, ACTIONS.MODIFY, ACTIONS.DELETE],
    apikeys:  [ACTIONS.READ],
    usage:    [ACTIONS.READ],
    budgets:  [ACTIONS.READ, ACTIONS.WRITE, ACTIONS.MODIFY, ACTIONS.DELETE],
    alerts:   [ACTIONS.READ, ACTIONS.MODIFY]
  },

  manager: {
    users:    [ACTIONS.READ], // can view but not manage users
    teams:    [ACTIONS.READ, ACTIONS.MODIFY], // can update team details
    projects: [ACTIONS.READ, ACTIONS.WRITE, ACTIONS.MODIFY],
    providers:[ACTIONS.READ],
    apikeys:  [ACTIONS.READ],
    usage:    [ACTIONS.READ],
    budgets:  [ACTIONS.READ, ACTIONS.WRITE, ACTIONS.MODIFY],
    alerts:   [ACTIONS.READ, ACTIONS.MODIFY]
  },

  engineer: {
    teams:    [ACTIONS.READ],
    projects: [ACTIONS.READ, ACTIONS.WRITE], // can create projects, but not delete
    providers:[ACTIONS.READ],
    usage:    [ACTIONS.READ],
    budgets:  [ACTIONS.READ],
    alerts:   [ACTIONS.READ]
  },

  viewer: {
    teams:    [ACTIONS.READ],
    projects: [ACTIONS.READ],
    providers:[ACTIONS.READ],
    usage:    [ACTIONS.READ]
  }
};
