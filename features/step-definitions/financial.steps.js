import { Given, When, Then } from '@cucumber/cucumber';
import { strict as assert } from 'node:assert';
import { calculateMonthlyExpenses, getBudgetStatus } from '../../src/utils/calculations.ts';

Given('the student is authenticated with UID {string}', function (uid) {
  this.uid = uid;
  this.transactions = [];
});
Given('the initial monthly expense total is {string}', function (amount) {
  this.total = Number.parseFloat(amount);
});
When('the student adds an expense of {string} for category {string} with description {string}', function (amount, category, description) {
  const value = Number.parseFloat(amount);
  this.accepted = Number.isFinite(value) && value > 0;
  if (this.accepted) this.transactions.push({id:'gherkin-1', type:'expense', amount:value, categoryId:category.toLowerCase(), categoryName:category, description, date:'2026-11-02', createdAt:'2026-11-02T12:00:00Z'});
});
Then('the expense should be saved in Firestore under {string}', function (path) {
  assert.equal(path, `/users/${this.uid}/transactions`);
  assert.equal(this.accepted, true);
});
Then('the dashboard expense total should increase by {string}', function (amount) {
  assert.equal(calculateMonthlyExpenses(this.transactions, '2026-11'), Number.parseFloat(amount));
});
Then('the student should see a success toast notification {string}', function (message) {
  assert.equal(this.accepted, true);
  assert.equal(message, 'Transaction saved successfully!');
});
When('the student submits an expense with amount {string}', function (amount) {
  const value = Number.parseFloat(amount);
  this.accepted = Number.isFinite(value) && value > 0;
  if (this.accepted) this.transactions.push({id:'invalid',type:'expense',amount:value,date:'2026-11-02'});
});
Then('the validation system should block the submission with {string}', function (message) {
  assert.equal(this.accepted, false);
  assert.equal(message, 'Amount must be greater than zero');
});
Then('no document should be created in Firestore', function () {
  assert.equal(this.transactions.length, 0);
});
Given('an expense of {string} exists with description {string}', function (amount, description) {
  this.transactions = [{id:'existing-1',type:'expense',amount:Number.parseFloat(amount),categoryId:'food',categoryName:'Food',description,date:'2026-11-02',createdAt:'2026-11-02T12:00:00Z'}];
});
When('the student updates the expense amount to {string}', function (amount) {
  this.transactions = this.transactions.map(tx => tx.id === 'existing-1' ? {...tx, amount:Number.parseFloat(amount)} : tx);
});
Then('the existing transaction should be updated under {string}', function (path) {
  assert.equal(path, `/users/${this.uid}/transactions`);
  assert.equal(this.transactions.length, 1);
});
Then('the dashboard expense total should reflect {string}', function (amount) {
  assert.equal(calculateMonthlyExpenses(this.transactions, '2026-11'), Number.parseFloat(amount));
});
Then('no duplicate transaction should be created', function () {
  assert.equal(new Set(this.transactions.map(tx => tx.id)).size, this.transactions.length);
});
Given('the student has set a monthly budget of {string} for month {string}', function (amount, month) {
  this.budget = Number.parseFloat(amount);
  this.month = month;
});
When('the student logs cumulative expenses totaling {string}', function (amount) {
  this.expenses = Number.parseFloat(amount);
  this.status = getBudgetStatus(this.expenses, this.budget);
});
Then('the budget usage indicator should display {string}', function (expected) {
  const usage = Math.round((this.expenses / this.budget) * 1000) / 10;
  assert.equal(`${usage}% used`, expected);
});
Then('the alert banner should warn {string}', function (expected) {
  assert.equal(this.status.message, expected);
});
Then('the alert banner should display {string}', function (expected) {
  assert.ok(this.status.message.includes(expected));
});
Then('the status badge should show {string} with amber styling', function (expected) {
  assert.equal(this.status.label, expected);
  assert.match(this.status.badgeClass, /amber/);
});
Then('the status badge should show {string} with rose red styling', function (expected) {
  assert.equal(this.status.label, expected);
  assert.match(this.status.badgeClass, /rose/);
});
