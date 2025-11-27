import React, { useState } from "react";
import type { JSX } from "react";
import "../styles/healthbenefits.css";

// ============================================
// TYPE DEFINITIONS
// ============================================

interface HealthExpense {
	id: number;
	employeeId: number;
	employeeName: string;
	expenseType: "doctor" | "medicine" | "lab" | "hospital" | "dental" | "vision" | "other";
	amount: number;
	date: string;
	description: string;
	receiptUrl: string;
	status: "pending" | "approved" | "denied" | "reimbursed";
	submittedDate: string;
	reviewedBy?: string;
	reviewedDate?: string;
	reviewNotes?: string;
	reimbursementDate?: string;
	reimbursementAmount?: number;
}

interface EmployeeBenefitStatus {
	employeeId: number;
	employeeName: string;
	deductibleLimit: number;
	reimbursementLimit: number;
	totalSubmitted: number;
	totalApproved: number;
	amountTowardDeductible: number;
	eligibleForReimbursement: number;
	totalReimbursed: number;
	remainingReimbursement: number;
	expenses: HealthExpense[];
}

// ============================================
// ICONS (reusing from main file)
// ============================================

const Icons = {
	Plus: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M12 5v14M5 12h14" />
		</svg>
	),
	Upload: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
		</svg>
	),
	Download: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
		</svg>
	),
	Check: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M20 6L9 17l-5-5" />
		</svg>
	),
	X: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M18 6L6 18M6 6l12 12" />
		</svg>
	),
	FileText: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
			<path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
		</svg>
	),
	DollarSign: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
		</svg>
	),
	Calendar: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<rect x="3" y="4" width="18" height="18" rx="2" />
			<path d="M16 2v4M8 2v4M3 10h18" />
		</svg>
	),
	Search: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="11" cy="11" r="8" />
			<path d="M21 21l-4.35-4.35" />
		</svg>
	),
	Filter: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
		</svg>
	),
	Eye: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
			<circle cx="12" cy="12" r="3" />
		</svg>
	),
	AlertCircle: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="12" r="10" />
			<path d="M12 8v4M12 16h.01" />
		</svg>
	),
	TrendingUp: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M23 6l-9.5 9.5-5-5L1 18" />
			<path d="M17 6h6v6" />
		</svg>
	),
	Activity: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
		</svg>
	),
};

// ============================================
// MOCK DATA
// ============================================

const mockExpenses: HealthExpense[] = [
	{
		id: 1,
		employeeId: 1,
		employeeName: "Anna Reyes",
		expenseType: "doctor",
		amount: 1500,
		date: "2025-11-20",
		description: "Annual check-up and consultation",
		receiptUrl: "#",
		status: "approved",
		submittedDate: "2025-11-21",
		reviewedBy: "John Doe",
		reviewedDate: "2025-11-22",
		reviewNotes: "Approved - routine medical care",
	},
	{
		id: 2,
		employeeId: 1,
		employeeName: "Anna Reyes",
		expenseType: "medicine",
		amount: 850,
		date: "2025-11-23",
		description: "Prescribed medications",
		receiptUrl: "#",
		status: "approved",
		submittedDate: "2025-11-24",
		reviewedBy: "John Doe",
		reviewedDate: "2025-11-25",
		reviewNotes: "Approved - prescription medicines",
	},
	{
		id: 3,
		employeeId: 1,
		employeeName: "Anna Reyes",
		expenseType: "lab",
		amount: 2200,
		date: "2025-11-26",
		description: "Blood tests and laboratory work",
		receiptUrl: "#",
		status: "pending",
		submittedDate: "2025-11-27",
	},
	{
		id: 4,
		employeeId: 2,
		employeeName: "Pedro Garcia",
		expenseType: "dental",
		amount: 3500,
		date: "2025-11-15",
		description: "Dental cleaning and filling",
		receiptUrl: "#",
		status: "approved",
		submittedDate: "2025-11-16",
		reviewedBy: "John Doe",
		reviewedDate: "2025-11-17",
		reviewNotes: "Approved - dental care",
		reimbursementDate: "2025-11-20",
		reimbursementAmount: 500,
	},
	{
		id: 5,
		employeeId: 3,
		employeeName: "Maria Santos",
		expenseType: "hospital",
		amount: 5000,
		date: "2025-11-10",
		description: "Emergency room visit",
		receiptUrl: "#",
		status: "denied",
		submittedDate: "2025-11-11",
		reviewedBy: "John Doe",
		reviewedDate: "2025-11-12",
		reviewNotes: "Denied - Not covered under plan",
	},
];

// ============================================
// SUBMISSION FORM COMPONENT
// ============================================

const SubmitExpenseForm: React.FC<{ onClose: () => void; onSubmit: (expense: Partial<HealthExpense>) => void }> = ({ onClose, onSubmit }) => {
	const [formData, setFormData] = useState({
		expenseType: "doctor" as HealthExpense["expenseType"],
		amount: "",
		date: "",
		description: "",
		receipt: null as File | null,
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit({
			expenseType: formData.expenseType,
			amount: parseFloat(formData.amount),
			date: formData.date,
			description: formData.description,
			receiptUrl: formData.receipt ? URL.createObjectURL(formData.receipt) : "",
			status: "pending",
			submittedDate: new Date().toISOString().split("T")[0],
		});
		onClose();
	};

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal-content" onClick={(e) => e.stopPropagation()}>
				<div className="modal-header">
					<h2>Submit Health Expense</h2>
					<button className="close-btn" onClick={onClose}>
						<Icons.X />
					</button>
				</div>

				<form onSubmit={handleSubmit} className="expense-form">
					<div className="form-group">
						<label htmlFor="expenseType">Expense Type *</label>
						<select id="expenseType" value={formData.expenseType} onChange={(e) => setFormData({ ...formData, expenseType: e.target.value as HealthExpense["expenseType"] })} required>
							<option value="doctor">Doctor Visit</option>
							<option value="medicine">Medicine/Prescription</option>
							<option value="lab">Laboratory Tests</option>
							<option value="hospital">Hospital Care</option>
							<option value="dental">Dental Care</option>
							<option value="vision">Vision Care</option>
							<option value="other">Other Medical</option>
						</select>
					</div>

					<div className="form-row">
						<div className="form-group">
							<label htmlFor="amount">Amount (₱) *</label>
							<input type="number" id="amount" step="0.01" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} placeholder="0.00" required />
						</div>

						<div className="form-group">
							<label htmlFor="date">Date of Service *</label>
							<input type="date" id="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
						</div>
					</div>

					<div className="form-group">
						<label htmlFor="description">Description *</label>
						<textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Brief description of the medical service or expense" rows={3} required />
					</div>

					<div className="form-group">
						<label htmlFor="receipt">Upload Receipt *</label>
						<div className="file-upload-area">
							<input type="file" id="receipt" accept="image/*,.pdf" onChange={(e) => setFormData({ ...formData, receipt: e.target.files?.[0] || null })} required />
							<div className="file-upload-content">
								<Icons.Upload />
								<p>{formData.receipt ? formData.receipt.name : "Click to upload or drag and drop"}</p>
								<span>PNG, JPG, or PDF (max 10MB)</span>
							</div>
						</div>
					</div>

					<div className="form-actions">
						<button type="button" className="btn-secondary" onClick={onClose}>
							Cancel
						</button>
						<button type="submit" className="btn-primary">
							Submit Expense
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

// ============================================
// EXPENSE REVIEW MODAL
// ============================================

const ReviewExpenseModal: React.FC<{
	expense: HealthExpense;
	onClose: () => void;
	onApprove: (id: number, notes: string) => void;
	onDeny: (id: number, notes: string) => void;
}> = ({ expense, onClose, onApprove, onDeny }) => {
	const [notes, setNotes] = useState("");

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal-content review-modal" onClick={(e) => e.stopPropagation()}>
				<div className="modal-header">
					<h2>Review Expense</h2>
					<button className="close-btn" onClick={onClose}>
						<Icons.X />
					</button>
				</div>

				<div className="review-content">
					<div className="expense-details-grid">
						<div className="detail-item">
							<span className="detail-label">Employee</span>
							<span className="detail-value">{expense.employeeName}</span>
						</div>
						<div className="detail-item">
							<span className="detail-label">Expense Type</span>
							<span className="detail-value expense-type">{expense.expenseType}</span>
						</div>
						<div className="detail-item">
							<span className="detail-label">Amount</span>
							<span className="detail-value amount">₱{expense.amount.toLocaleString()}</span>
						</div>
						<div className="detail-item">
							<span className="detail-label">Date of Service</span>
							<span className="detail-value">{new Date(expense.date).toLocaleDateString()}</span>
						</div>
						<div className="detail-item full-width">
							<span className="detail-label">Description</span>
							<span className="detail-value">{expense.description}</span>
						</div>
						<div className="detail-item">
							<span className="detail-label">Submitted Date</span>
							<span className="detail-value">{new Date(expense.submittedDate).toLocaleDateString()}</span>
						</div>
					</div>

					<div className="receipt-section">
						<h3>Receipt</h3>
						<div className="receipt-preview">
							<Icons.FileText />
							<span>receipt_{expense.id}.pdf</span>
							<button className="btn-link">
								<Icons.Download /> Download
							</button>
						</div>
					</div>

					<div className="form-group">
						<label htmlFor="reviewNotes">Review Notes</label>
						<textarea id="reviewNotes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add notes about this review..." rows={3} />
					</div>

					<div className="review-actions">
						<button className="btn-secondary" onClick={onClose}>
							Cancel
						</button>
						<button
							className="btn-danger"
							onClick={() => {
								onDeny(expense.id, notes);
								onClose();
							}}>
							<Icons.X /> Deny
						</button>
						<button
							className="btn-success"
							onClick={() => {
								onApprove(expense.id, notes);
								onClose();
							}}>
							<Icons.Check /> Approve
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

// ============================================
// REIMBURSEMENT MODAL
// ============================================

const ReimbursementModal: React.FC<{
	expense: HealthExpense;
	employeeStatus: EmployeeBenefitStatus;
	onClose: () => void;
	onSubmit: (id: number, amount: number, date: string) => void;
}> = ({ expense, employeeStatus, onClose, onSubmit }) => {
	const [amount, setAmount] = useState(expense.amount.toString());
	const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

	const maxReimbursable = Math.min(expense.amount, employeeStatus.remainingReimbursement);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(expense.id, parseFloat(amount), date);
		onClose();
	};

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal-content" onClick={(e) => e.stopPropagation()}>
				<div className="modal-header">
					<h2>Process Reimbursement</h2>
					<button className="close-btn" onClick={onClose}>
						<Icons.X />
					</button>
				</div>

				<div className="reimbursement-info">
					<div className="info-row">
						<span>Employee:</span>
						<strong>{expense.employeeName}</strong>
					</div>
					<div className="info-row">
						<span>Expense Amount:</span>
						<strong>₱{expense.amount.toLocaleString()}</strong>
					</div>
					<div className="info-row">
						<span>Eligible for Reimbursement:</span>
						<strong className="text-green">₱{employeeStatus.eligibleForReimbursement.toLocaleString()}</strong>
					</div>
					<div className="info-row">
						<span>Remaining Budget:</span>
						<strong>₱{employeeStatus.remainingReimbursement.toLocaleString()}</strong>
					</div>
					<div className="info-row highlight">
						<span>Max Reimbursable for This Expense:</span>
						<strong>₱{maxReimbursable.toLocaleString()}</strong>
					</div>
				</div>

				<form onSubmit={handleSubmit} className="expense-form">
					<div className="form-group">
						<label htmlFor="reimbursementAmount">Reimbursement Amount (₱) *</label>
						<input type="number" id="reimbursementAmount" step="0.01" max={maxReimbursable} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required />
						<span className="form-hint">Maximum: ₱{maxReimbursable.toLocaleString()}</span>
					</div>

					<div className="form-group">
						<label htmlFor="reimbursementDate">Reimbursement Date *</label>
						<input type="date" id="reimbursementDate" value={date} onChange={(e) => setDate(e.target.value)} required />
					</div>

					<div className="form-actions">
						<button type="button" className="btn-secondary" onClick={onClose}>
							Cancel
						</button>
						<button type="submit" className="btn-primary">
							Process Reimbursement
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

// ============================================
// EMPLOYEE BENEFITS OVERVIEW CARD
// ============================================

const BenefitsOverviewCard: React.FC<{ status: EmployeeBenefitStatus }> = ({ status }) => {
	const deductibleProgress = (status.amountTowardDeductible / status.deductibleLimit) * 100;
	const reimbursementProgress = (status.totalReimbursed / status.reimbursementLimit) * 100;

	return (
		<div className="benefits-overview-card">
			<div className="card-header">
				<h3>{status.employeeName}'s Benefits Status</h3>
			</div>

			<div className="benefits-stats-grid">
				<div className="benefit-stat">
					<div className="stat-icon blue">
						<Icons.FileText />
					</div>
					<div className="stat-content">
						<span className="stat-label">Total Submitted</span>
						<span className="stat-value">₱{status.totalSubmitted.toLocaleString()}</span>
					</div>
				</div>

				<div className="benefit-stat">
					<div className="stat-icon green">
						<Icons.Check />
					</div>
					<div className="stat-content">
						<span className="stat-label">Total Approved</span>
						<span className="stat-value">₱{status.totalApproved.toLocaleString()}</span>
					</div>
				</div>

				<div className="benefit-stat">
					<div className="stat-icon orange">
						<Icons.TrendingUp />
					</div>
					<div className="stat-content">
						<span className="stat-label">Eligible for Reimbursement</span>
						<span className="stat-value">₱{status.eligibleForReimbursement.toLocaleString()}</span>
					</div>
				</div>

				<div className="benefit-stat">
					<div className="stat-icon purple">
						<Icons.DollarSign />
					</div>
					<div className="stat-content">
						<span className="stat-label">Total Reimbursed</span>
						<span className="stat-value">₱{status.totalReimbursed.toLocaleString()}</span>
					</div>
				</div>
			</div>

			<div className="progress-section">
				<div className="progress-item">
					<div className="progress-header">
						<span className="progress-label">Deductible Progress</span>
						<span className="progress-value">
							₱{status.amountTowardDeductible.toLocaleString()} / ₱{status.deductibleLimit.toLocaleString()}
						</span>
					</div>
					<div className="progress-bar">
						<div className="progress-fill blue" style={{ width: `${Math.min(deductibleProgress, 100)}%` }} />
					</div>
					{status.amountTowardDeductible >= status.deductibleLimit ? <span className="progress-status success">✓ Deductible met! Eligible for reimbursement.</span> : <span className="progress-status">₱{(status.deductibleLimit - status.amountTowardDeductible).toLocaleString()} remaining to meet deductible</span>}
				</div>

				<div className="progress-item">
					<div className="progress-header">
						<span className="progress-label">Reimbursement Used</span>
						<span className="progress-value">
							₱{status.totalReimbursed.toLocaleString()} / ₱{status.reimbursementLimit.toLocaleString()}
						</span>
					</div>
					<div className="progress-bar">
						<div className="progress-fill green" style={{ width: `${Math.min(reimbursementProgress, 100)}%` }} />
					</div>
					<span className="progress-status">₱{status.remainingReimbursement.toLocaleString()} available for reimbursement</span>
				</div>
			</div>
		</div>
	);
};

// ============================================
// MAIN HEALTH BENEFITS COMPONENT
// ============================================

const HealthBenefits: React.FC = () => {
	const [view, setView] = useState<"employee" | "admin">("admin");
	const [expenses, setExpenses] = useState<HealthExpense[]>(mockExpenses);
	const [showSubmitForm, setShowSubmitForm] = useState(false);
	const [selectedExpense, setSelectedExpense] = useState<HealthExpense | null>(null);
	const [showReviewModal, setShowReviewModal] = useState(false);
	const [showReimbursementModal, setShowReimbursementModal] = useState(false);
	const [filterStatus, setFilterStatus] = useState<string>("all");
	const [searchQuery, setSearchQuery] = useState("");

	// Calculate employee benefit statuses
	const calculateEmployeeStatus = (employeeId: number): EmployeeBenefitStatus => {
		const employeeExpenses = expenses.filter((e) => e.employeeId === employeeId);
		const employee = employeeExpenses[0];

		const totalSubmitted = employeeExpenses.reduce((sum, e) => sum + e.amount, 0);
		const totalApproved = employeeExpenses.filter((e) => e.status === "approved" || e.status === "reimbursed").reduce((sum, e) => sum + e.amount, 0);
		const totalReimbursed = employeeExpenses.filter((e) => e.status === "reimbursed").reduce((sum, e) => sum + (e.reimbursementAmount || 0), 0);

		const deductibleLimit = 3000;
		const reimbursementLimit = 3000; // Total reimbursement budget (6000 - 3000)

		const amountTowardDeductible = Math.min(totalApproved, deductibleLimit);
		const eligibleForReimbursement = Math.max(0, totalApproved - deductibleLimit);
		const remainingReimbursement = Math.max(0, reimbursementLimit - totalReimbursed);

		return {
			employeeId,
			employeeName: employee?.employeeName || "",
			deductibleLimit,
			reimbursementLimit,
			totalSubmitted,
			totalApproved,
			amountTowardDeductible,
			eligibleForReimbursement,
			totalReimbursed,
			remainingReimbursement,
			expenses: employeeExpenses,
		};
	};

	const handleSubmitExpense = (expense: Partial<HealthExpense>) => {
		const newExpense: HealthExpense = {
			id: expenses.length + 1,
			employeeId: 1, // Current user
			employeeName: "Anna Reyes", // Current user
			expenseType: expense.expenseType!,
			amount: expense.amount!,
			date: expense.date!,
			description: expense.description!,
			receiptUrl: expense.receiptUrl!,
			status: "pending",
			submittedDate: expense.submittedDate!,
		};
		setExpenses([...expenses, newExpense]);
	};

	const handleApprove = (id: number, notes: string) => {
		setExpenses(
			expenses.map((e) =>
				e.id === id
					? {
							...e,
							status: "approved" as const,
							reviewedBy: "John Doe",
							reviewedDate: new Date().toISOString().split("T")[0],
							reviewNotes: notes,
					  }
					: e
			)
		);
	};

	const handleDeny = (id: number, notes: string) => {
		setExpenses(
			expenses.map((e) =>
				e.id === id
					? {
							...e,
							status: "denied" as const,
							reviewedBy: "John Doe",
							reviewedDate: new Date().toISOString().split("T")[0],
							reviewNotes: notes,
					  }
					: e
			)
		);
	};

	const handleReimbursement = (id: number, amount: number, date: string) => {
		setExpenses(
			expenses.map((e) =>
				e.id === id
					? {
							...e,
							status: "reimbursed" as const,
							reimbursementAmount: amount,
							reimbursementDate: date,
					  }
					: e
			)
		);
	};

	// Filter expenses
	const filteredExpenses = expenses.filter((expense) => {
		const matchesStatus = filterStatus === "all" || expense.status === filterStatus;
		const matchesSearch = expense.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) || expense.description.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesStatus && matchesSearch;
	});

	// Get unique employees
	const uniqueEmployees = Array.from(new Set(expenses.map((e) => e.employeeId))).map((id) => calculateEmployeeStatus(id));

	// Current employee status (for employee view)
	const currentEmployeeStatus = calculateEmployeeStatus(1);

	return (
		<div className="health-benefits-page">
			<div className="page-header">
				<div>
					<h1>Health Benefits & Reimbursement</h1>
					<p className="page-subtitle">Track medical expenses, deductibles, and reimbursements</p>
				</div>
				<div className="header-actions">
					<div className="view-toggle">
						<button className={view === "employee" ? "active" : ""} onClick={() => setView("employee")}>
							Employee View
						</button>
						<button className={view === "admin" ? "active" : ""} onClick={() => setView("admin")}>
							Admin View
						</button>
					</div>
					{view === "employee" && (
						<button className="btn-primary" onClick={() => setShowSubmitForm(true)}>
							<Icons.Plus /> Submit Expense
						</button>
					)}
				</div>
			</div>

			{view === "employee" ? (
				// EMPLOYEE VIEW
				<div className="employee-view">
					<BenefitsOverviewCard status={currentEmployeeStatus} />

					<div className="expenses-section">
						<div className="section-header">
							<h2>My Expenses</h2>
							<div className="header-filters">
								<div className="search-input">
									<Icons.Search />
									<input type="text" placeholder="Search expenses..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
								</div>
								<select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
									<option value="all">All Status</option>
									<option value="pending">Pending</option>
									<option value="approved">Approved</option>
									<option value="denied">Denied</option>
									<option value="reimbursed">Reimbursed</option>
								</select>
							</div>
						</div>

						<div className="expenses-table">
							<table>
								<thead>
									<tr>
										<th>Date</th>
										<th>Type</th>
										<th>Description</th>
										<th>Amount</th>
										<th>Status</th>
										<th>Submitted</th>
										<th>Actions</th>
									</tr>
								</thead>
								<tbody>
									{currentEmployeeStatus.expenses
										.filter((e) => filterStatus === "all" || e.status === filterStatus)
										.map((expense) => (
											<tr key={expense.id}>
												<td>{new Date(expense.date).toLocaleDateString()}</td>
												<td>
													<span className="expense-type-badge">{expense.expenseType}</span>
												</td>
												<td>{expense.description}</td>
												<td className="amount">₱{expense.amount.toLocaleString()}</td>
												<td>
													<span className={`status-badge ${expense.status}`}>{expense.status}</span>
												</td>
												<td>{new Date(expense.submittedDate).toLocaleDateString()}</td>
												<td>
													<button
														className="btn-icon"
														onClick={() => {
															setSelectedExpense(expense);
															setShowReviewModal(true);
														}}>
														<Icons.Eye />
													</button>
												</td>
											</tr>
										))}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			) : (
				// ADMIN VIEW
				<div className="admin-view">
					<div className="admin-stats-grid">
						{uniqueEmployees.map((employee) => (
							<div key={employee.employeeId} className="employee-summary-card">
								<div className="employee-header">
									<div className="employee-avatar">
										<img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${employee.employeeName}`} alt={employee.employeeName} />
									</div>
									<div className="employee-info">
										<h3>{employee.employeeName}</h3>
										<span className="employee-id">ID: EMP{employee.employeeId.toString().padStart(3, "0")}</span>
									</div>
								</div>

								<div className="employee-stats">
									<div className="stat-row">
										<span>Deductible:</span>
										<strong className={employee.amountTowardDeductible >= employee.deductibleLimit ? "text-green" : ""}>
											₱{employee.amountTowardDeductible.toLocaleString()} / ₱{employee.deductibleLimit.toLocaleString()}
										</strong>
									</div>
									<div className="stat-row">
										<span>Eligible for Reimbursement:</span>
										<strong className="text-orange">₱{employee.eligibleForReimbursement.toLocaleString()}</strong>
									</div>
									<div className="stat-row">
										<span>Reimbursed:</span>
										<strong>₱{employee.totalReimbursed.toLocaleString()}</strong>
									</div>
									<div className="stat-row">
										<span>Remaining Budget:</span>
										<strong className="text-blue">₱{employee.remainingReimbursement.toLocaleString()}</strong>
									</div>
								</div>

								<div className="mini-progress">
									<div className="progress-bar">
										<div className="progress-fill" style={{ width: `${Math.min((employee.amountTowardDeductible / employee.deductibleLimit) * 100, 100)}%` }} />
									</div>
								</div>
							</div>
						))}
					</div>

					<div className="expenses-section">
						<div className="section-header">
							<h2>All Expenses</h2>
							<div className="header-filters">
								<div className="search-input">
									<Icons.Search />
									<input type="text" placeholder="Search by employee or description..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
								</div>
								<select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
									<option value="all">All Status</option>
									<option value="pending">Pending Review</option>
									<option value="approved">Approved</option>
									<option value="denied">Denied</option>
									<option value="reimbursed">Reimbursed</option>
								</select>
							</div>
						</div>

						<div className="expenses-table">
							<table>
								<thead>
									<tr>
										<th>Employee</th>
										<th>Date</th>
										<th>Type</th>
										<th>Description</th>
										<th>Amount</th>
										<th>Status</th>
										<th>Submitted</th>
										<th>Actions</th>
									</tr>
								</thead>
								<tbody>
									{filteredExpenses.map((expense) => {
										const employeeStatus = calculateEmployeeStatus(expense.employeeId);
										return (
											<tr key={expense.id}>
												<td>
													<div className="employee-cell">
														<img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${expense.employeeName}`} alt={expense.employeeName} />
														<span>{expense.employeeName}</span>
													</div>
												</td>
												<td>{new Date(expense.date).toLocaleDateString()}</td>
												<td>
													<span className="expense-type-badge">{expense.expenseType}</span>
												</td>
												<td>{expense.description}</td>
												<td className="amount">₱{expense.amount.toLocaleString()}</td>
												<td>
													<span className={`status-badge ${expense.status}`}>{expense.status}</span>
												</td>
												<td>{new Date(expense.submittedDate).toLocaleDateString()}</td>
												<td>
													<div className="action-buttons">
														{expense.status === "pending" && (
															<button
																className="btn-sm btn-primary"
																onClick={() => {
																	setSelectedExpense(expense);
																	setShowReviewModal(true);
																}}>
																Review
															</button>
														)}
														{expense.status === "approved" && employeeStatus.eligibleForReimbursement > 0 && employeeStatus.remainingReimbursement > 0 && (
															<button
																className="btn-sm btn-success"
																onClick={() => {
																	setSelectedExpense(expense);
																	setShowReimbursementModal(true);
																}}>
																Reimburse
															</button>
														)}
														{expense.status === "reimbursed" && (
															<span className="reimbursed-info">
																₱{expense.reimbursementAmount?.toLocaleString()} on {expense.reimbursementDate && new Date(expense.reimbursementDate).toLocaleDateString()}
															</span>
														)}
													</div>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			)}

			{/* MODALS */}
			{showSubmitForm && <SubmitExpenseForm onClose={() => setShowSubmitForm(false)} onSubmit={handleSubmitExpense} />}

			{showReviewModal && selectedExpense && (
				<ReviewExpenseModal
					expense={selectedExpense}
					onClose={() => {
						setShowReviewModal(false);
						setSelectedExpense(null);
					}}
					onApprove={handleApprove}
					onDeny={handleDeny}
				/>
			)}

			{showReimbursementModal && selectedExpense && (
				<ReimbursementModal
					expense={selectedExpense}
					employeeStatus={calculateEmployeeStatus(selectedExpense.employeeId)}
					onClose={() => {
						setShowReimbursementModal(false);
						setSelectedExpense(null);
					}}
					onSubmit={handleReimbursement}
				/>
			)}
		</div>
	);
};

export default HealthBenefits;
