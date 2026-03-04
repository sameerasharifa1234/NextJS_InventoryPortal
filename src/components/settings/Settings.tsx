"use client";

import { useState } from "react";
import { User, Bell, Sliders, Icon ,Mail, AlertTriangle } from "lucide-react";

type TabType = "Profile" | "Notifications" | "Preferences";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("Profile");

  return (
    <div className=" bg-white-50">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-500">
          Manage your account and preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <TabButton
          icon={<User size={16} />}
          label="Profile"
          active={activeTab === "Profile"}
          onClick={() => setActiveTab("Profile")}
        />
        <TabButton
          icon={<Bell size={16} />}
          label="Notifications"
          active={activeTab === "Notifications"}
          onClick={() => setActiveTab("Notifications")}
        />
        <TabButton
          icon={<Sliders size={16} />}
          label="Preferences"
          active={activeTab === "Preferences"}
          onClick={() => setActiveTab("Preferences")}
        />
      </div>

      {/* Content */}
      {activeTab === "Profile" && <ProfileSection />}
      {activeTab === "Notifications" && <NotificationSection />}
      {activeTab === "Preferences" && <PreferencesSection />}
    </div>
  );
}

/* ---------------------------------- */
/* Tab Button Component */
/* ---------------------------------- */

function TabButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition ${
        active
          ? "bg-blue-600 text-white"
          : "bg-white border text-gray-600 hover:bg-gray-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

/* ---------------------------------- */
/* Profile Section */
/* ---------------------------------- */

function ProfileSection() {
  return (
    <div className="space-y-6">
      {/* Profile Info */}
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Profile Information
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Update your personal details and contact information
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="First Name" defaultValue="John" />
          <Input label="Last Name" defaultValue="Doe" />
        </div>

        <div className="mt-4">
          <Input label="Email" defaultValue="john.doe@company.com" />
        </div>

        <div className="mt-4">
          <Input label="Role" defaultValue="Inventory Issuer" disabled />
        </div>

        <div className="mt-4">
          <Input label="Department" defaultValue="Operations" />
        </div>

        <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Save Changes
        </button>
      </div>
      <br/>
      {/* Change Password */}
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Change Password
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Update your password to keep your account secure
        </p>

        <Input label="Current Password" type="password" />
        <div className="mt-4">
          <Input label="New Password" type="password" />
        </div>
        <div className="mt-4">
          <Input label="Confirm New Password" type="password" />
        </div>

        <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Update Password
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------- */
/* Notification Preferences */
/* ---------------------------------- */

function NotificationSection() {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Notification Preferences
        </h2>
        <p className="text-sm text-gray-500">
          Choose how you want to be notified about inventory activities
        </p>
      </div>

      <div className="space-y-6">
        <ToggleRow
          icon={<Mail size={18} />}
          title="Email Notifications"
          description="Receive notifications via email"
        />
        <ToggleRow
          icon={<Bell size={18} />}
          title="Push Notifications"
          description="Receive push notifications in browser"
        />
        <ToggleRow
          icon={<AlertTriangle size={18} />}
          title="Low Stock Alerts"
          description="Get notified when parts fall below minimum stock"
        />
      </div>
    </div>
  );
}

/* ---------------------------------- */
/* Display Preferences */
/* ---------------------------------- */

function PreferencesSection() {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Display Preferences
        </h2>
        <p className="text-sm text-gray-500">
          Customize your dashboard appearance
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Items per page
        </label>
        <input
          type="number"
          defaultValue={12}
          className="w-32 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Date Format
        </label>
        <input
          type="text"
          defaultValue="YYYY-MM-DD"
          className="w-64 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
        Save Preferences
      </button>
    </div>
  );
}

/* ---------------------------------- */
/* Reusable Input */
/* ---------------------------------- */

function Input({
  label,
  type = "text",
  defaultValue,
  disabled = false,
}: {
  label: string;
  type?: string;
  defaultValue?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        defaultValue={defaultValue}
        disabled={disabled}
        className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
          disabled ? "bg-gray-100 text-gray-500" : ""
        }`}
      />
    </div>
  );
}

/* ---------------------------------- */
/* Toggle Row */
/* ---------------------------------- */

function ToggleRow({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex items-center justify-between">
      {/* Left Side */}
      <div className="flex items-start gap-3">
        <div className="text-blue-600 mt-1">{icon}</div>

        <div>
          <p className="text-sm font-medium text-gray-800">{title}</p>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>

      {/* Toggle Switch */}
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative w-11 h-6 rounded-full transition ${
          enabled ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

