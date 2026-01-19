import './style.css'

const app = {
  currentPage: 'login',
  currentUser: null,
  menuOpen: false,

  init() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
      this.currentPage = 'dashboard';
    }
    this.render();
  },

  render() {
    const appDiv = document.querySelector('#app');
    appDiv.innerHTML = this.getPageHTML();
    this.attachEventListeners();
  },

  getPageHTML() {
    if (this.currentPage === 'login') return this.getLoginPage();
    if (this.currentPage === 'forgotPassword') return this.getForgotPasswordPage();
    if (this.currentPage === 'verifyOTP') return this.getVerifyOTPPage();

    return `
      ${this.getHeader()}
      <div class="container">
        ${this.getPageContent()}
      </div>
    `;
  },

  getHeader() {
    return `
      <div class="header">
        <div class="header-left">
          <button class="menu-btn" id="menuBtn">⋮</button>
          <div class="company-name">SLR Aivon</div>
        </div>
        <div class="user-email">${this.currentUser?.email || ''}</div>
      </div>
      ${this.menuOpen ? this.getDropdownMenu() : ''}
    `;
  },

  getDropdownMenu() {
    return `
      <div class="dropdown-menu" id="dropdownMenu">
        <button id="goBack">← Go Back</button>
        <button id="goHome">🏠 Go Home</button>
        <button id="support">💬 Support</button>
        <button id="myEmail">📧 My Email: ${this.currentUser?.email || ''}</button>
      </div>
    `;
  },

  getLoginPage() {
    return `
      <div class="login-container">
        <div class="login-box">
          <h1 class="login-title">SLR Aivon</h1>
          <h2 class="login-title" style="font-size: 1.25rem;">Login to Your Account</h2>
          <form id="loginForm">
            <div class="form-group">
              <label>Email</label>
              <input type="email" id="email" required />
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" id="password" required />
            </div>
            <button type="submit" class="btn btn-primary">Login</button>
            <button type="button" class="link-btn" id="forgotPasswordBtn">Forgot Password?</button>
          </form>
        </div>
      </div>
    `;
  },

  getForgotPasswordPage() {
    return `
      <div class="login-container">
        <div class="login-box">
          <h1 class="login-title">Forgot Password</h1>
          <form id="forgotPasswordForm">
            <div class="form-group">
              <label>Email</label>
              <input type="email" id="forgotEmail" required />
            </div>
            <button type="submit" class="btn btn-primary">Send OTP</button>
            <button type="button" class="link-btn" id="backToLoginBtn">Back to Login</button>
          </form>
        </div>
      </div>
    `;
  },

  getVerifyOTPPage() {
    return `
      <div class="login-container">
        <div class="login-box">
          <h1 class="login-title">Verify OTP</h1>
          <div class="alert alert-success">OTP sent to your email. Use: 123456</div>
          <form id="verifyOTPForm">
            <div class="form-group">
              <label>OTP</label>
              <input type="text" id="otp" required />
            </div>
            <div class="form-group">
              <label>New Password</label>
              <input type="password" id="newPassword" required />
            </div>
            <div class="form-group">
              <label>Confirm Password</label>
              <input type="password" id="confirmPassword" required />
            </div>
            <button type="submit" class="btn btn-primary">Reset Password</button>
          </form>
        </div>
      </div>
    `;
  },

  getPageContent() {
    switch(this.currentPage) {
      case 'dashboard': return this.getDashboard();
      case 'invoice': return this.getInvoicePage();
      case 'orders': return this.getOrdersPage();
      case 'workers': return this.getWorkersPage();
      case 'materials': return this.getMaterialsPage();
      case 'inputBills': return this.getInputBillsPage();
      case 'taxFiling': return this.getTaxFilingPage();
      case 'ewayBill': return this.getEwayBillPage();
      case 'profit': return this.getProfitPage();
      case 'generateInvoice': return this.getGenerateInvoicePage();
      case 'oldInvoice': return this.getOldInvoicePage();
      default: return this.getDashboard();
    }
  },

  getDashboard() {
    const modules = [
      { id: 'invoice', icon: '📄', title: 'Invoice' },
      { id: 'orders', icon: '📦', title: 'Orders' },
      { id: 'workers', icon: '👷', title: 'Workers' },
      { id: 'materials', icon: '🏗️', title: 'Materials' },
      { id: 'inputBills', icon: '💰', title: 'Input Bills' },
      { id: 'taxFiling', icon: '📊', title: 'Tax Filing' },
      { id: 'ewayBill', icon: '🚚', title: 'E-Way Bill' },
      { id: 'profit', icon: '💹', title: 'Profit' }
    ];

    return `
      <h1 class="page-title">Dashboard</h1>
      <div class="dashboard-grid">
        ${modules.map(m => `
          <div class="dashboard-card" data-module="${m.id}">
            <div class="dashboard-card-icon">${m.icon}</div>
            <div class="dashboard-card-title">${m.title}</div>
          </div>
        `).join('')}
      </div>
    `;
  },

  getInvoicePage() {
    return `
      <h1 class="page-title">Invoice</h1>
      <div class="button-group">
        <button class="btn btn-primary" id="generateNewInvoiceBtn">Generate New Invoice</button>
        <button class="btn btn-secondary" id="oldInvoiceBtn">Old Invoice</button>
      </div>
    `;
  },

  getGenerateInvoicePage() {
    return `
      <h1 class="page-title">Generate New Invoice</h1>
      <div class="section">
        <div class="button-group">
          <label class="btn btn-secondary" style="cursor: pointer;">
            Upload PO (PDF)
            <input type="file" id="uploadPO" accept=".pdf" style="display: none;" />
          </label>
          <button class="btn btn-success" id="printInvoiceBtn">Print Invoice</button>
        </div>

        <table class="invoice-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Item Description</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Amount</th>
              <th>GST %</th>
              <th>GST Amount</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="invoiceRows">
            <tr data-row="0">
              <td>1</td>
              <td><input type="text" data-field="description" /></td>
              <td><input type="number" data-field="quantity" value="0" /></td>
              <td><input type="number" data-field="rate" value="0" /></td>
              <td class="amount">0.00</td>
              <td><input type="number" data-field="gst" value="18" /></td>
              <td class="gstAmount">0.00</td>
              <td class="total">0.00</td>
              <td><button class="btn btn-danger btn-sm" data-action="delete">Delete</button></td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="7" style="text-align: right;"><strong>Grand Total:</strong></td>
              <td id="grandTotal"><strong>0.00</strong></td>
              <td></td>
            </tr>
          </tfoot>
        </table>

        <button class="btn btn-primary" id="addRowBtn" style="margin-top: 1rem;">Add Row</button>
      </div>
    `;
  },

  getOldInvoicePage() {
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    const grouped = this.groupByMonth(invoices);

    return `
      <h1 class="page-title">Old Invoices</h1>
      <div class="section">
        ${Object.keys(grouped).length === 0 ? '<p>No invoices found.</p>' : ''}
        ${Object.entries(grouped).map(([month, items]) => `
          <div class="month-group">
            <h3 class="month-title">${month}</h3>
            ${items.map(inv => `
              <div class="list-item">
                <div>
                  <strong>Invoice #${inv.invoiceNo}</strong> - ${inv.companyName}
                </div>
                <div>Total: ₹${inv.total}</div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;
  },

  getOrdersPage() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const grouped = this.groupByMonth(orders);

    return `
      <h1 class="page-title">Orders</h1>
      <div class="section">
        <div class="file-upload" id="uploadOrderArea">
          <input type="file" id="uploadOrder" accept=".pdf" />
          <p>Click to upload order document (PDF)</p>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">All Orders</h2>
        ${Object.keys(grouped).length === 0 ? '<p>No orders found.</p>' : ''}
        ${Object.entries(grouped).map(([month, items]) => `
          <div class="month-group">
            <h3 class="month-title">${month}</h3>
            ${items.map(order => `
              <div class="list-item">
                <div><strong>${order.fileName}</strong></div>
                <div>${new Date(order.date).toLocaleDateString()}</div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;
  },

  getWorkersPage() {
    const workers = JSON.parse(localStorage.getItem('workers') || '[]');

    return `
      <h1 class="page-title">Workers</h1>
      <div class="section">
        <h2 class="section-title">Add New Worker</h2>
        <form id="addWorkerForm">
          <div class="form-group">
            <label>Worker Name</label>
            <input type="text" id="workerName" required />
          </div>
          <div class="form-group">
            <label>Weekly Salary (₹)</label>
            <input type="number" id="weeklySalary" required />
          </div>
          <button type="submit" class="btn btn-primary">Add Worker</button>
        </form>
      </div>

      <div class="section">
        <h2 class="section-title">All Workers</h2>
        ${workers.length === 0 ? '<p>No workers found.</p>' : ''}
        ${workers.map((worker, index) => `
          <div class="worker-card">
            <h3>${worker.name}</h3>
            <p>Weekly Salary: ₹${worker.weeklySalary}</p>
            <p>Monthly Total: ₹${(worker.weeklySalary * 4).toFixed(2)}</p>
            <button class="btn btn-danger" data-action="deleteWorker" data-index="${index}">Delete Worker</button>
          </div>
        `).join('')}
      </div>
    `;
  },

  getMaterialsPage() {
    const rawMaterials = JSON.parse(localStorage.getItem('rawMaterials') || '[]');
    const dispatchMaterials = JSON.parse(localStorage.getItem('dispatchMaterials') || '[]');

    return `
      <h1 class="page-title">Materials</h1>

      <div class="tabs">
        <button class="tab-btn active" data-tab="raw">Raw Material</button>
        <button class="tab-btn" data-tab="dispatch">Dispatch Material</button>
      </div>

      <div id="rawTab">
        <div class="section">
          <h2 class="section-title">Add Raw Material</h2>
          <form id="addRawMaterialForm">
            <div class="form-group">
              <label>Material Name</label>
              <input type="text" id="rawMaterialName" required />
            </div>
            <div class="form-group">
              <label>Quantity</label>
              <input type="number" id="rawMaterialQty" required />
            </div>
            <div class="form-group">
              <label>Cost (₹)</label>
              <input type="number" id="rawMaterialCost" required />
            </div>
            <button type="submit" class="btn btn-primary">Add Material</button>
          </form>
        </div>

        <div class="section">
          <h2 class="section-title">Raw Materials</h2>
          ${rawMaterials.length === 0 ? '<p>No materials found.</p>' : ''}
          ${rawMaterials.map(mat => `
            <div class="list-item">
              <div><strong>${mat.name}</strong> - Qty: ${mat.quantity}</div>
              <div>₹${mat.cost}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div id="dispatchTab" class="hidden">
        <div class="section">
          <h2 class="section-title">Add Dispatch Material</h2>
          <form id="addDispatchMaterialForm">
            <div class="form-group">
              <label>Material Name</label>
              <input type="text" id="dispatchMaterialName" required />
            </div>
            <div class="form-group">
              <label>Quantity</label>
              <input type="number" id="dispatchMaterialQty" required />
            </div>
            <button type="submit" class="btn btn-primary">Add Material</button>
          </form>
        </div>

        <div class="section">
          <h2 class="section-title">Dispatch Materials</h2>
          ${dispatchMaterials.length === 0 ? '<p>No materials found.</p>' : ''}
          ${dispatchMaterials.map(mat => `
            <div class="list-item">
              <div><strong>${mat.name}</strong></div>
              <div>Qty: ${mat.quantity}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  getInputBillsPage() {
    const bills = JSON.parse(localStorage.getItem('inputBills') || '[]');

    return `
      <h1 class="page-title">Input Bills</h1>

      <div class="section">
        <h2 class="section-title">Upload Document</h2>
        <div class="file-upload" id="uploadBillArea">
          <input type="file" id="uploadBill" accept=".pdf" />
          <p>Click to upload bill document (PDF)</p>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">Or Enter GST Amount Manually</h2>
        <form id="addGSTForm">
          <div class="form-group">
            <label>GST Amount (₹)</label>
            <input type="number" id="gstAmount" required />
          </div>
          <div class="form-group">
            <label>Description</label>
            <input type="text" id="gstDescription" required />
          </div>
          <button type="submit" class="btn btn-primary">Add GST Entry</button>
        </form>
      </div>

      <div class="section">
        <h2 class="section-title">All Input Bills</h2>
        ${bills.length === 0 ? '<p>No bills found.</p>' : ''}
        ${bills.map(bill => `
          <div class="list-item">
            <div><strong>${bill.description || bill.fileName}</strong></div>
            <div>${bill.amount ? '₹' + bill.amount : new Date(bill.date).toLocaleDateString()}</div>
          </div>
        `).join('')}
      </div>
    `;
  },

  getTaxFilingPage() {
    return `
      <h1 class="page-title">Tax Filing</h1>
      <div class="section">
        <p>Tax filing information and documents will be displayed here.</p>
        <p>This module can be extended to show GST returns, tax calculations, and filing status.</p>
      </div>
    `;
  },

  getEwayBillPage() {
    const ewayBills = JSON.parse(localStorage.getItem('ewayBills') || '[]');
    const grouped = this.groupByMonth(ewayBills);

    return `
      <h1 class="page-title">E-Way Bill</h1>

      <div class="section">
        <h2 class="section-title">Upload E-Way Bill</h2>
        <div class="file-upload" id="uploadEwayArea">
          <input type="file" id="uploadEway" accept=".pdf" />
          <p>Click to upload E-Way Bill (PDF)</p>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">All E-Way Bills</h2>
        ${Object.keys(grouped).length === 0 ? '<p>No E-Way bills found.</p>' : ''}
        ${Object.entries(grouped).map(([month, items]) => `
          <div class="month-group">
            <h3 class="month-title">${month}</h3>
            ${items.map(bill => `
              <div class="list-item">
                <div><strong>${bill.fileName}</strong></div>
                <div>${new Date(bill.date).toLocaleDateString()}</div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;
  },

  getProfitPage() {
    const months = this.generateMonthsData();

    return `
      <h1 class="page-title">Profit Analysis</h1>
      ${months.map(month => `
        <div class="profit-card">
          <h2 class="month-title">${month.name}</h2>
          <div class="profit-row">
            <strong>Total Sales:</strong>
            <span>₹${month.sales.toLocaleString()}</span>
          </div>
          <div class="profit-row">
            <strong>Raw Material Cost:</strong>
            <span>₹${month.materialCost.toLocaleString()}</span>
          </div>
          <div class="profit-row">
            <strong>Worker Wages:</strong>
            <span>₹${month.wages.toLocaleString()}</span>
          </div>
          <div class="profit-row">
            <strong>GST Payable:</strong>
            <span>₹${month.gst.toLocaleString()}</span>
          </div>
          <div class="profit-row">
            <strong>Net Profit:</strong>
            <span>₹${month.profit.toLocaleString()}</span>
          </div>
        </div>
      `).join('')}
    `;
  },

  generateMonthsData() {
    const months = ['January 2024', 'February 2024', 'March 2024'];
    return months.map(name => {
      const sales = Math.floor(Math.random() * 500000) + 200000;
      const materialCost = Math.floor(sales * 0.3);
      const wages = Math.floor(Math.random() * 50000) + 30000;
      const gst = Math.floor(sales * 0.18);
      const profit = sales - materialCost - wages - gst;

      return { name, sales, materialCost, wages, gst, profit };
    });
  },

  groupByMonth(items) {
    const grouped = {};
    items.forEach(item => {
      const date = new Date(item.date);
      const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      if (!grouped[monthYear]) grouped[monthYear] = [];
      grouped[monthYear].push(item);
    });
    return grouped;
  },

  attachEventListeners() {
    document.addEventListener('click', (e) => {
      if (e.target.id === 'menuBtn') {
        this.menuOpen = !this.menuOpen;
        this.render();
      }

      if (e.target.id === 'goBack') {
        window.history.back();
      }

      if (e.target.id === 'goHome') {
        this.currentPage = 'dashboard';
        this.menuOpen = false;
        this.render();
      }

      if (e.target.id === 'support') {
        alert('Support: contact@slraivon.com');
        this.menuOpen = false;
        this.render();
      }

      if (e.target.dataset.module) {
        this.currentPage = e.target.dataset.module;
        this.menuOpen = false;
        this.render();
      }

      if (e.target.id === 'generateNewInvoiceBtn') {
        this.currentPage = 'generateInvoice';
        this.render();
      }

      if (e.target.id === 'oldInvoiceBtn') {
        this.currentPage = 'oldInvoice';
        this.render();
      }

      if (e.target.id === 'addRowBtn') {
        this.addInvoiceRow();
      }

      if (e.target.dataset.action === 'delete') {
        e.target.closest('tr').remove();
        this.calculateInvoiceTotal();
      }

      if (e.target.id === 'printInvoiceBtn') {
        this.saveInvoice();
        window.print();
      }

      if (e.target.dataset.action === 'deleteWorker') {
        const workers = JSON.parse(localStorage.getItem('workers') || '[]');
        workers.splice(e.target.dataset.index, 1);
        localStorage.setItem('workers', JSON.stringify(workers));
        this.render();
      }

      if (e.target.classList.contains('tab-btn')) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        const tab = e.target.dataset.tab;
        document.getElementById('rawTab').classList.toggle('hidden', tab !== 'raw');
        document.getElementById('dispatchTab').classList.toggle('hidden', tab !== 'dispatch');
      }
    });

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (email === 'admin@slraivon.com' && password === '1234') {
          this.currentUser = { email };
          localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
          this.currentPage = 'dashboard';
          this.render();
        } else {
          alert('Invalid credentials');
        }
      });
    }

    const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
    if (forgotPasswordBtn) {
      forgotPasswordBtn.addEventListener('click', () => {
        this.currentPage = 'forgotPassword';
        this.render();
      });
    }

    const backToLoginBtn = document.getElementById('backToLoginBtn');
    if (backToLoginBtn) {
      backToLoginBtn.addEventListener('click', () => {
        this.currentPage = 'login';
        this.render();
      });
    }

    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
      forgotPasswordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.currentPage = 'verifyOTP';
        this.render();
      });
    }

    const verifyOTPForm = document.getElementById('verifyOTPForm');
    if (verifyOTPForm) {
      verifyOTPForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const otp = document.getElementById('otp').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (otp !== '123456') {
          alert('Invalid OTP');
          return;
        }

        if (newPassword !== confirmPassword) {
          alert('Passwords do not match');
          return;
        }

        alert('Password reset successful!');
        this.currentPage = 'login';
        this.render();
      });
    }

    const invoiceRows = document.getElementById('invoiceRows');
    if (invoiceRows) {
      invoiceRows.addEventListener('input', () => {
        this.calculateInvoiceTotal();
      });
    }

    const uploadPO = document.getElementById('uploadPO');
    if (uploadPO) {
      uploadPO.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          alert('PO uploaded! Auto-filling invoice data...');
          this.autoFillInvoice();
        }
      });
    }

    const uploadOrder = document.getElementById('uploadOrder');
    if (uploadOrder) {
      uploadOrder.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          const orders = JSON.parse(localStorage.getItem('orders') || '[]');
          orders.push({
            fileName: e.target.files[0].name,
            date: new Date().toISOString()
          });
          localStorage.setItem('orders', JSON.stringify(orders));
          this.render();
        }
      });
    }

    const addWorkerForm = document.getElementById('addWorkerForm');
    if (addWorkerForm) {
      addWorkerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const workers = JSON.parse(localStorage.getItem('workers') || '[]');
        workers.push({
          name: document.getElementById('workerName').value,
          weeklySalary: parseFloat(document.getElementById('weeklySalary').value)
        });
        localStorage.setItem('workers', JSON.stringify(workers));
        this.render();
      });
    }

    const addRawMaterialForm = document.getElementById('addRawMaterialForm');
    if (addRawMaterialForm) {
      addRawMaterialForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const materials = JSON.parse(localStorage.getItem('rawMaterials') || '[]');
        materials.push({
          name: document.getElementById('rawMaterialName').value,
          quantity: parseFloat(document.getElementById('rawMaterialQty').value),
          cost: parseFloat(document.getElementById('rawMaterialCost').value)
        });
        localStorage.setItem('rawMaterials', JSON.stringify(materials));
        this.render();
      });
    }

    const addDispatchMaterialForm = document.getElementById('addDispatchMaterialForm');
    if (addDispatchMaterialForm) {
      addDispatchMaterialForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const materials = JSON.parse(localStorage.getItem('dispatchMaterials') || '[]');
        materials.push({
          name: document.getElementById('dispatchMaterialName').value,
          quantity: parseFloat(document.getElementById('dispatchMaterialQty').value)
        });
        localStorage.setItem('dispatchMaterials', JSON.stringify(materials));
        this.render();
      });
    }

    const uploadBill = document.getElementById('uploadBill');
    if (uploadBill) {
      uploadBill.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          const bills = JSON.parse(localStorage.getItem('inputBills') || '[]');
          bills.push({
            fileName: e.target.files[0].name,
            date: new Date().toISOString()
          });
          localStorage.setItem('inputBills', JSON.stringify(bills));
          this.render();
        }
      });
    }

    const addGSTForm = document.getElementById('addGSTForm');
    if (addGSTForm) {
      addGSTForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const bills = JSON.parse(localStorage.getItem('inputBills') || '[]');
        bills.push({
          amount: parseFloat(document.getElementById('gstAmount').value),
          description: document.getElementById('gstDescription').value,
          date: new Date().toISOString()
        });
        localStorage.setItem('inputBills', JSON.stringify(bills));
        this.render();
      });
    }

    const uploadEway = document.getElementById('uploadEway');
    if (uploadEway) {
      uploadEway.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
          const bills = JSON.parse(localStorage.getItem('ewayBills') || '[]');
          bills.push({
            fileName: e.target.files[0].name,
            date: new Date().toISOString()
          });
          localStorage.setItem('ewayBills', JSON.stringify(bills));
          this.render();
        }
      });
    }
  },

  addInvoiceRow() {
    const tbody = document.getElementById('invoiceRows');
    const rowCount = tbody.children.length;
    const newRow = document.createElement('tr');
    newRow.dataset.row = rowCount;
    newRow.innerHTML = `
      <td>${rowCount + 1}</td>
      <td><input type="text" data-field="description" /></td>
      <td><input type="number" data-field="quantity" value="0" /></td>
      <td><input type="number" data-field="rate" value="0" /></td>
      <td class="amount">0.00</td>
      <td><input type="number" data-field="gst" value="18" /></td>
      <td class="gstAmount">0.00</td>
      <td class="total">0.00</td>
      <td><button class="btn btn-danger" data-action="delete">Delete</button></td>
    `;
    tbody.appendChild(newRow);
  },

  calculateInvoiceTotal() {
    const rows = document.querySelectorAll('#invoiceRows tr');
    let grandTotal = 0;

    rows.forEach(row => {
      const qty = parseFloat(row.querySelector('[data-field="quantity"]')?.value || 0);
      const rate = parseFloat(row.querySelector('[data-field="rate"]')?.value || 0);
      const gst = parseFloat(row.querySelector('[data-field="gst"]')?.value || 0);

      const amount = qty * rate;
      const gstAmount = amount * (gst / 100);
      const total = amount + gstAmount;

      if (row.querySelector('.amount')) row.querySelector('.amount').textContent = amount.toFixed(2);
      if (row.querySelector('.gstAmount')) row.querySelector('.gstAmount').textContent = gstAmount.toFixed(2);
      if (row.querySelector('.total')) row.querySelector('.total').textContent = total.toFixed(2);

      grandTotal += total;
    });

    const grandTotalEl = document.getElementById('grandTotal');
    if (grandTotalEl) grandTotalEl.innerHTML = `<strong>${grandTotal.toFixed(2)}</strong>`;
  },

  autoFillInvoice() {
    const rows = document.querySelectorAll('#invoiceRows tr');
    if (rows[0]) {
      const descInput = rows[0].querySelector('[data-field="description"]');
      const qtyInput = rows[0].querySelector('[data-field="quantity"]');
      const rateInput = rows[0].querySelector('[data-field="rate"]');

      if (descInput) descInput.value = 'Sample Product';
      if (qtyInput) qtyInput.value = '10';
      if (rateInput) rateInput.value = '1000';

      this.calculateInvoiceTotal();
    }
  },

  saveInvoice() {
    const rows = document.querySelectorAll('#invoiceRows tr');
    const grandTotal = document.getElementById('grandTotal')?.textContent || '0';

    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    invoices.push({
      invoiceNo: 'INV' + Date.now(),
      companyName: 'Demo Company',
      total: grandTotal,
      date: new Date().toISOString()
    });
    localStorage.setItem('invoices', JSON.stringify(invoices));
  }
};

app.init();
