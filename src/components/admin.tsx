import React, { useState } from "react";
import type { JSX } from "react";
import type { ReactNode } from "react";
import "../App.css";
import HealthBenefits from "./healthbenefits";
// ============================================
// TYPE DEFINITIONS
// ============================================

// Navigation Types
interface SubNavItem {
	id: string;
	label: string;
}

interface NavigationItem {
	id: string;
	label: string;
	icon: React.FC;
	subItems?: SubNavItem[];
}

// Data Types
interface Person {
	id: number;
	name: string;
	email: string;
	phone: string;
	household: string;
	tags: string[];
	status: "active" | "pending" | "inactive";
}

interface Activity {
	type: "checkin" | "donation" | "event" | "hr" | "volunteer";
	user: string;
	action: string;
	target: string;
	time: string;
	status: "success" | "pending" | "info";
}

interface Task {
	title: string;
	assignee: string;
	due: string;
	priority: "high" | "medium" | "low";
	module: string;
}

interface Event {
	name: string;
	date: string;
	time: string;
	attendees: number;
	checkedIn: number;
}

interface QuickAction {
	label: string;
	icon: React.FC;
	color: "blue" | "green" | "purple" | "orange";
}

// Component Props Types
interface SidebarProps {
	activeItem: string;
	setActiveItem: (item: string) => void;
	expandedItems: string[];
	toggleExpanded: (itemId: string) => void;
	collapsed: boolean;
	setCollapsed: (collapsed: boolean) => void;
}

interface HeaderProps {
	searchQuery: string;
	setSearchQuery: (query: string) => void;
}

interface StatsCardProps {
	title: string;
	value: string;
	change: string;
	changeType: "up" | "down";
	icon: React.FC;
	color: "blue" | "green" | "purple" | "orange";
}

// ============================================
// ICONS
// ============================================

const Icons = {
	Dashboard: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<rect x="3" y="3" width="7" height="7" rx="1" />
			<rect x="14" y="3" width="7" height="7" rx="1" />
			<rect x="3" y="14" width="7" height="7" rx="1" />
			<rect x="14" y="14" width="7" height="7" rx="1" />
		</svg>
	),
	People: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="7" r="4" />
			<path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
		</svg>
	),
	HR: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<rect x="2" y="3" width="20" height="14" rx="2" />
			<path d="M8 21h8M12 17v4" />
		</svg>
	),
	CRM: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
		</svg>
	),
	Groups: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="9" cy="7" r="3" />
			<circle cx="17" cy="7" r="3" />
			<path d="M3 21a6 6 0 0 1 12 0" />
			<path d="M15 21a6 6 0 0 1 6-6" />
		</svg>
	),
	Events: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<rect x="3" y="4" width="18" height="18" rx="2" />
			<path d="M16 2v4M8 2v4M3 10h18" />
		</svg>
	),
	Giving: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
		</svg>
	),
	Communication: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
		</svg>
	),
	Reports: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M18 20V10M12 20V4M6 20v-6" />
		</svg>
	),
	Settings: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="12" r="3" />
			<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
		</svg>
	),
	Search: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="11" cy="11" r="8" />
			<path d="M21 21l-4.35-4.35" />
		</svg>
	),
	Bell: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
		</svg>
	),
	ChevronDown: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M6 9l6 6 6-6" />
		</svg>
	),
	ChevronRight: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M9 18l6-6-6-6" />
		</svg>
	),
	Plus: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M12 5v14M5 12h14" />
		</svg>
	),
	MoreVertical: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="12" r="1" />
			<circle cx="12" cy="5" r="1" />
			<circle cx="12" cy="19" r="1" />
		</svg>
	),
	Clock: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="12" r="10" />
			<path d="M12 6v6l4 2" />
		</svg>
	),
	CheckCircle: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
			<path d="M22 4L12 14.01l-3-3" />
		</svg>
	),
	AlertCircle: (): JSX.Element => (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
	TrendingDown: (): JSX.Element => (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M23 18l-9.5-9.5-5 5L1 6" />
			<path d="M17 18h6v-6" />
		</svg>
	),
	Menu: (): JSX.Element => (
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M3 12h18M3 6h18M3 18h18" />
		</svg>
	),
};

// ============================================
// NAVIGATION DATA
// ============================================

const navigationItems: NavigationItem[] = [
	{ id: "dashboard", label: "Dashboard", icon: Icons.Dashboard },
	{
		id: "people",
		label: "People Management",
		icon: Icons.People,
		subItems: [
			{ id: "profiles", label: "Profiles" },
			{ id: "households", label: "Households" },
			{ id: "custom-fields", label: "Custom Fields" },
			{ id: "relationships", label: "Relationships" },
		],
	},
	{
		id: "hr",
		label: "HR & Employee",
		icon: Icons.HR,
		subItems: [
			{ id: "onboarding", label: "Onboarding" },
			{ id: "pto", label: "Time Off / PTO" },
			{ id: "attendance", label: "Attendance" },
			{ id: "payroll", label: "Payroll" },
			{ id: "documents", label: "Documents" },
			{ id: "performance", label: "Performance" },
			{ id: "health-benefits", label: "Health Benefits" },
		],
	},
	{
		id: "crm",
		label: "CRM & Contacts",
		icon: Icons.CRM,
		subItems: [
			{ id: "leads", label: "Leads" },
			{ id: "contacts", label: "Contacts" },
			{ id: "pipeline", label: "Pipeline" },
			{ id: "deals", label: "Deals" },
			{ id: "activities", label: "Activities" },
		],
	},
	{
		id: "groups",
		label: "Groups & Volunteers",
		icon: Icons.Groups,
		subItems: [
			{ id: "all-groups", label: "All Groups" },
			{ id: "volunteers", label: "Volunteers" },
			{ id: "scheduling", label: "Scheduling" },
			{ id: "recognition", label: "Recognition" },
		],
	},
	{
		id: "events",
		label: "Events & Check-In",
		icon: Icons.Events,
		subItems: [
			{ id: "calendar", label: "Calendar" },
			{ id: "registration", label: "Registration" },
			{ id: "checkin", label: "Check-In" },
			{ id: "attendance-report", label: "Attendance" },
		],
	},
	{
		id: "giving",
		label: "Giving & Donations",
		icon: Icons.Giving,
		subItems: [
			{ id: "donations", label: "Donations" },
			{ id: "recurring", label: "Recurring Gifts" },
			{ id: "pledges", label: "Pledges" },
			{ id: "statements", label: "Tax Statements" },
		],
	},
	{
		id: "communication",
		label: "Communication",
		icon: Icons.Communication,
		subItems: [
			{ id: "email-campaigns", label: "Email Campaigns" },
			{ id: "sms", label: "SMS" },
			{ id: "push", label: "Push Notifications" },
			{ id: "templates", label: "Templates" },
		],
	},
	{
		id: "reports",
		label: "Reports & Analytics",
		icon: Icons.Reports,
		subItems: [
			{ id: "dashboard-reports", label: "Dashboards" },
			{ id: "custom-reports", label: "Custom Reports" },
			{ id: "export", label: "Export Data" },
		],
	},
	{ id: "settings", label: "Settings", icon: Icons.Settings },
];

// ============================================
// SIDEBAR COMPONENT
// ============================================

const Sidebar: React.FC<SidebarProps> = ({ activeItem, setActiveItem, expandedItems, toggleExpanded, collapsed, setCollapsed }) => {
	return (
		<aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
			<div className="sidebar-header">
				<div className="logo">
					<div className="logo-icon">
						<span>U</span>
					</div>
					{!collapsed && <span className="logo-text">UnifyHub</span>}
				</div>
				<button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
					<Icons.Menu />
				</button>
			</div>

			<nav className="sidebar-nav">
				{navigationItems.map((item) => (
					<div key={item.id} className="nav-item-wrapper">
						<button
							className={`nav-item ${activeItem === item.id ? "active" : ""}`}
							onClick={() => {
								if (item.subItems) {
									toggleExpanded(item.id);
								} else {
									setActiveItem(item.id);
								}
							}}>
							<span className="nav-icon">
								<item.icon />
							</span>
							{!collapsed && (
								<>
									<span className="nav-label">{item.label}</span>
									{item.subItems && (
										<span className={`nav-chevron ${expandedItems.includes(item.id) ? "expanded" : ""}`}>
											<Icons.ChevronRight />
										</span>
									)}
								</>
							)}
						</button>

						{!collapsed && item.subItems && expandedItems.includes(item.id) && (
							<div className="sub-nav">
								{item.subItems.map((subItem) => (
									<button key={subItem.id} className={`sub-nav-item ${activeItem === subItem.id ? "active" : ""}`} onClick={() => setActiveItem(subItem.id)}>
										{subItem.label}
									</button>
								))}
							</div>
						)}
					</div>
				))}
			</nav>

			<div className="sidebar-footer">
				<div className="user-profile">
					<div className="avatar">
						<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="User" />
					</div>
					{!collapsed && (
						<div className="user-info">
							<span className="user-name">John Doe</span>
							<span className="user-role">Super Admin</span>
						</div>
					)}
				</div>
			</div>
		</aside>
	);
};

// ============================================
// HEADER COMPONENT
// ============================================

const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery }) => {
	return (
		<header className="main-header">
			<div className="header-left">
				<div className="search-bar">
					<Icons.Search />
					<input type="text" placeholder="Global search... (Ctrl+K)" value={searchQuery} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)} />
				</div>
			</div>

			<div className="header-right">
				<div className="header-actions">
					<button className="header-btn add-new">
						<Icons.Plus />
						<span>Quick Add</span>
						<Icons.ChevronDown />
					</button>

					<button className="header-btn icon-btn notification-btn">
						<Icons.Bell />
						<span className="notification-badge">5</span>
					</button>
				</div>

				<div className="tenant-selector">
					<span className="tenant-name">Living Hope Church</span>
					<Icons.ChevronDown />
				</div>
			</div>
		</header>
	);
};

// ============================================
// STATS CARD COMPONENT
// ============================================

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, changeType, icon: Icon, color }) => {
	return (
		<div className={`stats-card ${color}`}>
			<div className="stats-header">
				<span className="stats-title">{title}</span>
				<div className="stats-icon">
					<Icon />
				</div>
			</div>
			<div className="stats-value">{value}</div>
			<div className={`stats-change ${changeType}`}>
				{changeType === "up" ? <Icons.TrendingUp /> : <Icons.TrendingDown />}
				<span>{change}</span>
			</div>
		</div>
	);
};

// ============================================
// QUICK ACTIONS COMPONENT
// ============================================

const QuickActionsCard: React.FC = () => {
	const actions: QuickAction[] = [
		{ label: "Add Person", icon: Icons.People, color: "blue" },
		{ label: "New Event", icon: Icons.Events, color: "green" },
		{ label: "Record Gift", icon: Icons.Giving, color: "purple" },
		{ label: "Send Message", icon: Icons.Communication, color: "orange" },
	];

	return (
		<div className="quick-actions-card">
			<h3>Quick Actions</h3>
			<div className="actions-grid">
				{actions.map((action, idx) => (
					<button key={idx} className={`action-btn ${action.color}`}>
						<action.icon />
						<span>{action.label}</span>
					</button>
				))}
			</div>
		</div>
	);
};

// ============================================
// RECENT ACTIVITY COMPONENT
// ============================================

const RecentActivity: React.FC = () => {
	const activities: Activity[] = [
		{ type: "checkin", user: "Maria Santos", action: "checked in", target: "Kids Ministry", time: "2 min ago", status: "success" },
		{ type: "donation", user: "John Dela Cruz", action: "donated", target: "₱5,000", time: "15 min ago", status: "success" },
		{ type: "event", user: "Youth Group", action: "registered for", target: "Summer Camp 2025", time: "1 hour ago", status: "info" },
		{ type: "hr", user: "Anna Reyes", action: "submitted", target: "PTO Request (Dec 20-24)", time: "2 hours ago", status: "pending" },
		{ type: "volunteer", user: "Pedro Garcia", action: "signed up for", target: "Worship Team", time: "3 hours ago", status: "success" },
	];

	const getStatusIcon = (status: Activity["status"]): JSX.Element => {
		switch (status) {
			case "success":
				return <Icons.CheckCircle />;
			case "pending":
				return <Icons.Clock />;
			default:
				return <Icons.AlertCircle />;
		}
	};

	return (
		<div className="activity-card">
			<div className="card-header">
				<h3>Recent Activity</h3>
				<button className="view-all-btn">View All</button>
			</div>
			<div className="activity-list">
				{activities.map((activity, idx) => (
					<div key={idx} className="activity-item">
						<div className={`activity-status ${activity.status}`}>{getStatusIcon(activity.status)}</div>
						<div className="activity-content">
							<p>
								<strong>{activity.user}</strong> {activity.action} <span className="highlight">{activity.target}</span>
							</p>
							<span className="activity-time">{activity.time}</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

// ============================================
// PENDING TASKS COMPONENT
// ============================================

const PendingTasks: React.FC = () => {
	const tasks: Task[] = [
		{ title: "Review PTO Request", assignee: "Anna Reyes", due: "Today", priority: "high", module: "HR" },
		{ title: "Follow up with Lead", assignee: "Mark Johnson", due: "Tomorrow", priority: "medium", module: "CRM" },
		{ title: "Approve Volunteer Application", assignee: "Lisa Chen", due: "Dec 20", priority: "low", module: "Groups" },
		{ title: "Send Event Reminder", assignee: "System", due: "Dec 18", priority: "medium", module: "Events" },
	];

	return (
		<div className="tasks-card">
			<div className="card-header">
				<h3>Pending Tasks</h3>
				<span className="task-count">{tasks.length}</span>
			</div>
			<div className="tasks-list">
				{tasks.map((task, idx) => (
					<div key={idx} className="task-item">
						<div className="task-checkbox">
							<input type="checkbox" id={`task-${idx}`} />
						</div>
						<div className="task-content">
							<p className="task-title">{task.title}</p>
							<div className="task-meta">
								<span className="task-assignee">{task.assignee}</span>
								<span className="task-due">Due: {task.due}</span>
							</div>
						</div>
						<div className="task-tags">
							<span className={`priority-tag ${task.priority}`}>{task.priority}</span>
							<span className="module-tag">{task.module}</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

// ============================================
// UPCOMING EVENTS COMPONENT
// ============================================

const UpcomingEvents: React.FC = () => {
	const events: Event[] = [
		{ name: "Sunday Worship Service", date: "Dec 22", time: "9:00 AM", attendees: 245, checkedIn: 0 },
		{ name: "Christmas Eve Service", date: "Dec 24", time: "7:00 PM", attendees: 180, checkedIn: 0 },
		{ name: "Youth Night", date: "Dec 27", time: "6:30 PM", attendees: 45, checkedIn: 0 },
	];

	return (
		<div className="events-card">
			<div className="card-header">
				<h3>Upcoming Events</h3>
				<button className="add-btn">
					<Icons.Plus /> New Event
				</button>
			</div>
			<div className="events-list">
				{events.map((event, idx) => (
					<div key={idx} className="event-item">
						<div className="event-date-box">
							<span className="event-month">{event.date.split(" ")[0]}</span>
							<span className="event-day">{event.date.split(" ")[1]}</span>
						</div>
						<div className="event-details">
							<h4>{event.name}</h4>
							<p>
								{event.time} • {event.attendees} registered
							</p>
						</div>
						<button className="event-action-btn">Open Check-In</button>
					</div>
				))}
			</div>
		</div>
	);
};

// ============================================
// GIVING OVERVIEW COMPONENT
// ============================================

const GivingOverview: React.FC = () => {
	const chartHeights: number[] = [65, 45, 80, 55, 90, 70, 85];
	const chartLabels: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

	return (
		<div className="giving-card">
			<div className="card-header">
				<h3>Giving Overview</h3>
				<select className="period-select">
					<option>This Month</option>
					<option>Last Month</option>
					<option>This Year</option>
				</select>
			</div>
			<div className="giving-stats">
				<div className="giving-stat">
					<span className="stat-label">Total Received</span>
					<span className="stat-value">₱458,250</span>
				</div>
				<div className="giving-stat">
					<span className="stat-label">Recurring</span>
					<span className="stat-value">₱125,000</span>
				</div>
				<div className="giving-stat">
					<span className="stat-label">One-Time</span>
					<span className="stat-value">₱333,250</span>
				</div>
			</div>
			<div className="giving-chart">
				<div className="chart-placeholder">
					<div className="chart-bars">
						{chartHeights.map((height, idx) => (
							<div key={idx} className="chart-bar" style={{ height: `${height}%` }}></div>
						))}
					</div>
					<div className="chart-labels">
						{chartLabels.map((label, idx) => (
							<span key={idx}>{label}</span>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

// ============================================
// DASHBOARD CONTENT COMPONENT
// ============================================

const DashboardContent: React.FC = () => {
	return (
		<div className="dashboard-content">
			<div className="page-header">
				<div>
					<h1>Dashboard</h1>
					<p className="page-subtitle">Welcome back! Here's what's happening today.</p>
				</div>
				<div className="header-date">
					<span>Tuesday, October 25, 2022</span>
				</div>
			</div>

			<div className="stats-grid">
				<StatsCard title="Total Members" value="1,284" change="+12% from last month" changeType="up" icon={Icons.People} color="blue" />
				<StatsCard title="Active Volunteers" value="156" change="+8% from last month" changeType="up" icon={Icons.Groups} color="green" />
				<StatsCard title="This Week's Giving" value="₱128,450" change="+15% from last week" changeType="up" icon={Icons.Giving} color="purple" />
				<StatsCard title="Avg. Attendance" value="312" change="-3% from last month" changeType="down" icon={Icons.Events} color="orange" />
			</div>

			<div className="dashboard-grid">
				<div className="grid-main">
					<RecentActivity />
					<UpcomingEvents />
				</div>
				<div className="grid-sidebar">
					<QuickActionsCard />
					<PendingTasks />
					<GivingOverview />
				</div>
			</div>
		</div>
	);
};

// ============================================
// PEOPLE MANAGEMENT COMPONENT
// ============================================

const PeopleContent: React.FC = () => {
	const [viewMode, setViewMode] = useState<"table" | "grid">("table");

	const people: Person[] = [
		{ id: 1, name: "Maria Santos", email: "maria.santos@email.com", phone: "+63 917 123 4567", household: "Santos Family", tags: ["Member", "Volunteer"], status: "active" },
		{ id: 2, name: "John Dela Cruz", email: "john.dc@email.com", phone: "+63 918 234 5678", household: "Dela Cruz Family", tags: ["Member", "Worship Team"], status: "active" },
		{ id: 3, name: "Anna Reyes", email: "anna.r@email.com", phone: "+63 919 345 6789", household: "Reyes Family", tags: ["Staff", "Admin"], status: "active" },
		{ id: 4, name: "Pedro Garcia", email: "pedro.g@email.com", phone: "+63 920 456 7890", household: "Garcia Family", tags: ["Member", "New"], status: "pending" },
		{ id: 5, name: "Lisa Chen", email: "lisa.chen@email.com", phone: "+63 921 567 8901", household: "Chen Family", tags: ["Member", "Youth"], status: "active" },
	];

	return (
		<div className="page-content">
			<div className="page-header">
				<div>
					<h1>People Management</h1>
					<p className="page-subtitle">Manage members, households, and relationships</p>
				</div>
				<button className="primary-btn">
					<Icons.Plus /> Add Person
				</button>
			</div>

			<div className="content-toolbar">
				<div className="toolbar-left">
					<div className="search-input">
						<Icons.Search />
						<input type="text" placeholder="Search people..." />
					</div>
					<div className="filter-group">
						<select className="filter-select">
							<option>All Status</option>
							<option>Active</option>
							<option>Pending</option>
							<option>Inactive</option>
						</select>
						<select className="filter-select">
							<option>All Tags</option>
							<option>Member</option>
							<option>Volunteer</option>
							<option>Staff</option>
						</select>
					</div>
				</div>
				<div className="toolbar-right">
					<div className="view-toggle">
						<button className={viewMode === "table" ? "active" : ""} onClick={() => setViewMode("table")}>
							Table
						</button>
						<button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")}>
							Grid
						</button>
					</div>
				</div>
			</div>

			<div className="data-table-container">
				<table className="data-table">
					<thead>
						<tr>
							<th>
								<input type="checkbox" />
							</th>
							<th>Name</th>
							<th>Email</th>
							<th>Phone</th>
							<th>Household</th>
							<th>Tags</th>
							<th>Status</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{people.map((person) => (
							<tr key={person.id}>
								<td>
									<input type="checkbox" />
								</td>
								<td>
									<div className="person-cell">
										<div className="person-avatar">
											<img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${person.name}`} alt={person.name} />
										</div>
										<span>{person.name}</span>
									</div>
								</td>
								<td>{person.email}</td>
								<td>{person.phone}</td>
								<td>
									<a href="#" className="link">
										{person.household}
									</a>
								</td>
								<td>
									<div className="tags-cell">
										{person.tags.map((tag, idx) => (
											<span key={idx} className="tag">
												{tag}
											</span>
										))}
									</div>
								</td>
								<td>
									<span className={`status-badge ${person.status}`}>{person.status}</span>
								</td>
								<td>
									<button className="action-icon-btn">
										<Icons.MoreVertical />
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div className="table-pagination">
				<span className="pagination-info">Showing 1-5 of 1,284 people</span>
				<div className="pagination-controls">
					<button disabled>Previous</button>
					<button className="active">1</button>
					<button>2</button>
					<button>3</button>
					<span>...</span>
					<button>257</button>
					<button>Next</button>
				</div>
			</div>
		</div>
	);
};

// ============================================
// PLACEHOLDER CONTENT COMPONENT
// ============================================

interface PlaceholderContentProps {
	title: string;
}

const PlaceholderContent: React.FC<PlaceholderContentProps> = ({ title }) => {
	return (
		<div className="page-content">
			<div className="page-header">
				<h1>{title}</h1>
				<p className="page-subtitle">This module is under development</p>
			</div>
			<div className="placeholder-content">
				<div className="placeholder-icon">🚧</div>
				<h2>Coming Soon</h2>
				<p>This feature is currently being developed based on the system architecture.</p>
			</div>
		</div>
	);
};

// ============================================
// MAIN APP COMPONENT
// ============================================

const AdminDashboard: React.FC = () => {
	const [activeItem, setActiveItem] = useState<string>("dashboard");
	const [expandedItems, setExpandedItems] = useState<string[]>(["people"]);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

	const toggleExpanded = (itemId: string): void => {
		setExpandedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]));
	};

	const renderContent = (): ReactNode => {
		switch (activeItem) {
			case "dashboard":
				return <DashboardContent />;
			case "profiles":
			case "people":
				return <PeopleContent />;
			case "health-benefits":
				return <HealthBenefits />;
			default:
				const formattedTitle = activeItem.charAt(0).toUpperCase() + activeItem.slice(1).replace("-", " ");
				return <PlaceholderContent title={formattedTitle} />;
		}
	};

	return (
		<div className={`admin-layout ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
			<Sidebar activeItem={activeItem} setActiveItem={setActiveItem} expandedItems={expandedItems} toggleExpanded={toggleExpanded} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

			<main className="main-content">
				<Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
				{renderContent()}
			</main>
		</div>
	);
};

export default AdminDashboard;
