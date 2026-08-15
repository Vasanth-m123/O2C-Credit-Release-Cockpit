const orders = [
  {
    salesOrderId: 'SO-104892',
    customer: 'Northwind Campus Supply',
    orderAmount: 185000,
    creditLimit: 250000,
    riskLevel: 'High',
    status: 'Blocked'
  },
  {
    salesOrderId: 'SO-104761',
    customer: 'Blue Valley Retail',
    orderAmount: 96000,
    creditLimit: 180000,
    riskLevel: 'Medium',
    status: 'Pending Review'
  },
  {
    salesOrderId: 'SO-104705',
    customer: 'Greenfield Medical Labs',
    orderAmount: 142500,
    creditLimit: 220000,
    riskLevel: 'Low',
    status: 'Approved'
  },
  {
    salesOrderId: 'SO-104688',
    customer: 'Summit Education Group',
    orderAmount: 214000,
    creditLimit: 300000,
    riskLevel: 'High',
    status: 'Blocked'
  },
  {
    salesOrderId: 'SO-104612',
    customer: 'Harbor Logistics Co.',
    orderAmount: 78000,
    creditLimit: 150000,
    riskLevel: 'Medium',
    status: 'Pending Review'
  },
  {
    salesOrderId: 'SO-104554',
    customer: 'City Center Markets',
    orderAmount: 132400,
    creditLimit: 200000,
    riskLevel: 'Low',
    status: 'Approved'
  },
  {
    salesOrderId: 'SO-104487',
    customer: 'Campus Books Ltd.',
    orderAmount: 119500,
    creditLimit: 180000,
    riskLevel: 'Medium',
    status: 'Pending Review'
  },
  {
    salesOrderId: 'SO-104431',
    customer: 'Horizon Public Services',
    orderAmount: 248750,
    creditLimit: 350000,
    riskLevel: 'Low',
    status: 'Approved'
  }
];

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function getRiskClass(riskLevel) {
  const normalized = riskLevel.toLowerCase();

  if (normalized === 'high') return 'risk-high';
  if (normalized === 'medium') return 'risk-medium';
  return 'risk-low';
}

function getStatusClass(status) {
  const normalized = status.toLowerCase();

  if (normalized === 'blocked') return 'status-blocked';
  if (normalized === 'pending review') return 'status-review';
  return 'status-approved';
}

function renderSummaryCards() {
  const totalOrders = orders.length;
  const blockedOrders = orders.filter((order) => order.status === 'Blocked').length;
  const pendingReview = orders.filter((order) => order.status === 'Pending Review').length;
  const totalExposure = orders.reduce((sum, order) => sum + order.orderAmount, 0);

  document.getElementById('totalOrders').textContent = totalOrders;
  document.getElementById('blockedOrders').textContent = blockedOrders;
  document.getElementById('pendingReview').textContent = pendingReview;
  document.getElementById('creditExposure').textContent = formatCurrency(totalExposure);
}

function renderOrderTable() {
  const tableBody = document.getElementById('orderTableBody');

  tableBody.innerHTML = orders
    .map(
      (order) => `
        <tr>
          <td>${order.salesOrderId}</td>
          <td>${order.customer}</td>
          <td>${formatCurrency(order.orderAmount)}</td>
          <td>${formatCurrency(order.creditLimit)}</td>
          <td><span class="risk-badge ${getRiskClass(order.riskLevel)}">${order.riskLevel}</span></td>
          <td><span class="status-badge ${getStatusClass(order.status)}">${order.status}</span></td>
        </tr>
      `
    )
    .join('');
}

function initDashboard() {
  renderSummaryCards();
  renderOrderTable();
}

document.addEventListener('DOMContentLoaded', initDashboard);
