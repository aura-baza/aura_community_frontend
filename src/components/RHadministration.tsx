import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
import { Button } from './ui/Button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/Card';
import { 
  Edit, 
  Plus,
  Bell,
  LogOut,
  Home,
  Users,
  Settings,
  FileText,
  HelpCircle
} from 'lucide-react';

interface HRAdministrationProps {
  onBackToLogin: () => void;
  onBackToDashboard: () => void;
}

export function HRAdministration({ onBackToLogin, onBackToDashboard }: HRAdministrationProps) {
  const employees = [
    {
      username: 'abrahamtate',
      userRole: 'Default CSS (Default Supervisor)',
      employeeName: 'Maaz Abraham',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'altankotilis',
      userRole: 'Default CSS (Default Supervisor)', 
      employeeName: 'Oğil Azuhwin',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'admin',
      userRole: 'Default CSS (Default Supervisor), Global Admin',
      employeeName: 'Aaron Hamilton',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'alanholy',
      userRole: 'Default CSS (Default Supervisor)',
      employeeName: 'Bindy Alan',
      status: 'Disabled',
      regions: '-'
    },
    {
      username: 'aliceduval',
      userRole: 'Default CSS (Default Supervisor)',
      employeeName: 'Alice Duval',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'amjadswed',
      userRole: 'Default CSS (Default Supervisor)',
      employeeName: 'Amjad Aswed',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'andrew.daley',
      userRole: 'Default CSS (Default Supervisor)',
      employeeName: 'Andrew Daley',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'andrewkeller',
      userRole: '-',
      employeeName: 'Andrew Keller',
      status: 'Enabled',
      regions: '-'
    },
    {
      username: 'annaschmidt',
      userRole: '-',
      employeeName: 'Anna Schmidt',
      status: 'Enabled',
      regions: '-'
    }
  ];

  const navigationTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'users', label: 'Users', active: true },
    { id: 'user-roles', label: 'Manage User Roles' },
    { id: 'job', label: 'Job' },
    { id: 'organization', label: 'Organization' },
    { id: 'announcements', label: 'Announcements' },
    { id: 'configurations', label: 'Configurations' },
    { id: 'audit-trail', label: 'Audit Trail' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-orange-500 text-white">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="text-white">
                  <span className="font-medium">OrangeHRM</span>
                </div>
              </div>
              <div className="text-white">
                <span className="text-lg">HR Administration</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-white" />
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onBackToLogin}
                className="text-white hover:bg-orange-600"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
              </Button>
            </div>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="px-6 py-0 border-t border-orange-400">
          <div className="flex items-center gap-8 overflow-x-auto">
            {navigationTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`flex items-center gap-2 px-3 py-3 text-sm whitespace-nowrap border-b-2 transition-colors ${
                    tab.active
                      ? 'border-white text-white'
                      : 'border-transparent text-orange-100 hover:text-white hover:border-orange-300'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Left Sidebar with User Profile */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <Avatar className="w-16 h-16">
                <AvatarImage src="/placeholder.jpg" />
                <AvatarFallback className="bg-teal-100 text-teal-700">AH</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium text-gray-900">Aaron Hamilton</h3>
                <p className="text-sm text-gray-600">Regional HR Manager</p>
              </div>
            </div>

            <div className="space-y-2">
              <Button
                onClick={onBackToDashboard}
                variant="ghost"
                className="w-full justify-start text-gray-700 hover:bg-gray-100"
              >
                ← Volver al Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6">
          <Card>
            <CardContent className="p-0">
              {/* Action Bar */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <Button className="bg-green-500 hover:bg-green-600 text-white rounded-full w-10 h-10 p-0">
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left">
                        <input type="checkbox" className="rounded border-gray-300" />
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Username ↑</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">User Role(s)</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Employee Name</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Regions</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {employees.map((employee, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <input type="checkbox" className="rounded border-gray-300" />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{employee.username}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                          {employee.userRole}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{employee.employeeName}</td>
                        <td className="px-6 py-4">
                          <Badge 
                            variant={employee.status === 'Enabled' ? 'default' : 'secondary'}
                            className={employee.status === 'Enabled' 
                              ? 'bg-green-100 text-green-800 hover:bg-green-100' 
                              : 'bg-red-100 text-red-800 hover:bg-red-100'
                            }
                          >
                            {employee.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{employee.regions}</td>
                        <td className="px-6 py-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-600 hover:text-gray-900"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}