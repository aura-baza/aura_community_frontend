import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
// import { Badge } from './ui/badge';
import { Button } from '../components/ui/Button';
// import { Progress } from './ui/progress';
import {
  Users,
  FileText,
  Clock,
  Calendar,
  Bell,
  UserPlus,
  ClipboardList,
  Target,
  Shield,
  CheckCircle,
  AlertCircle,
  Calendar as CalendarIcon,
  Home,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  LogOut,
  House,
} from 'lucide-react';

interface DashboardProps {
  onBackToLogin: () => void;
  onNavigateToHRAdmin: () => void;
}

export function Dashboard({ onBackToLogin }: DashboardProps) {
  const [selectedTab, setSelectedTab] = useState('gestion');

  const menuItems = [
    { id: 'admin', label: 'Administración de RRHH', icon: Settings },
    { id: 'gestion', label: 'Gestión de empleados', icon: Users, active: true },
    { id: 'informes', label: 'Informes y análisis', icon: BarChart3 },
    { id: 'dejar', label: 'Dejar', icon: Home },
    { id: 'seguimiento', label: 'Seguimiento del tiempo', icon: Clock },
    { id: 'asistencia', label: 'Asistencia', icon: Calendar },
    { id: 'reclutamiento', label: 'Reclutamiento (ATS)', icon: UserPlus },
    { id: 'incorporacion', label: 'Incorporación', icon: ClipboardList },
  ];

  const quickActions = [
    { icon: Users, label: 'Asignar tareas', color: 'bg-green-500' },
    { icon: CheckCircle, label: 'Lista de citas', color: 'bg-blue-500' },
    { icon: Target, label: 'Campaña de baja', color: 'bg-red-500' },
    { icon: Users, label: 'Solicitar horario', color: 'bg-purple-500' },
    { icon: CheckCircle, label: 'Solicitar lista', color: 'bg-teal-500' },
    { icon: Shield, label: 'Hoja de leyes', color: 'bg-orange-500' },
    { icon: Clock, label: 'Solicitud horaria', color: 'bg-yellow-500' },
    { icon: CheckCircle, label: 'Mi permiso', color: 'bg-indigo-500' },
  ];

  const pendingActions = [
    {
      text: '(8) Solicitudes de permiso para aprobar',
      type: 'pending',
      color: 'text-green-600',
    },
    {
      text: '(872) Hojas de asistencia para aprobar',
      type: 'pending',
      color: 'text-orange-500',
    },
    {
      text: '(56) Hojas de asistencia para aprobar',
      type: 'pending',
      color: 'text-orange-500',
    },
    {
      text: '(304) Hojas de asistencia para aprobar',
      type: 'pending',
      color: 'text-orange-500',
    },
    {
      text: '(7) Solicitudes generales de evaluación',
      type: 'pending',
      color: 'text-blue-600',
    },
    {
      text: '(2) Solicitudes de contratación para aprobar',
      type: 'pending',
      color: 'text-green-600',
    },
  ];

  const todayEmployees = [
    {
      name: 'Tony Stark',
      role: 'Director Senior',
      time: '10:56',
      avatar: '/placeholder.jpg',
    },
    {
      name: 'Peter Anderson',
      role: 'Director Senior',
      time: '10:56',
      avatar: '/placeholder.jpg',
    },
  ];

  const news = [
    {
      title: 'Nuestro excelente corretaje comercial quinto aniversario',
      date: '1 de enero de 2025',
      type: 'info',
    },
    {
      title: 'Lanzamiento de nuevos productos',
      date: '1 de enero de 2025',
      type: 'product',
    },
  ];

  const documents = [
    {
      title: 'Política de uso aceptable',
      date: '3 de enero de 2025',
    },
    {
      title: 'Modificaciones a la Política de RRHH',
      date: '2 de enero de 2025',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex"> 
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200">
        <div className="p-6">
          {/* User Profile */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={onBackToLogin}
              className="p-2 rounded-lg bg-teal-100 text-teal-600 hover:bg-teal-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <Avatar className="w-16 h-16">
              <AvatarImage src="/placeholder.jpg" />
              <AvatarFallback className="bg-teal-100 text-teal-700">
                AH
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium text-gray-900">Aarón Hamilton</h3>
              <p className="text-sm text-gray-600">
                Gerente Regional de Recursos Humanos
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-4">
              Base
            </p>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    item.id === selectedTab
                      ? 'bg-teal-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}

            <div className="pt-4">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
                <HelpCircle className="w-5 h-5" />
                <span className="text-sm">Más</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                    <House className="w-4 h-4 text-white" />
                  </div>
                  {/* <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div> */}
                </div>
                <h1 className="text-xl text-gray-900">Gestión de empleados</h1>
              </div>

              <nav className="flex gap-8">
                <button className="text-sm text-gray-600 hover:text-gray-900">
                  Lista de empleados
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900">
                  Mi información
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900">
                  Directorio
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900">
                  Zumbido
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900">
                  Anuncios
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900">
                  Organigrama
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-gray-500" />
              <Button
                variant="outline"
                size="sm"
                onClick={onBackToLogin}
                className="text-sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Finalizar la sesión
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column */}
            <div className="col-span-8 space-y-6">
              {/* Mis acciones */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Mis acciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingActions.map((action, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                        <span className={`text-sm ${action.color}`}>
                          {action.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Acceso rápido */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Acceso rápido</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    {quickActions.map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={index}
                          className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:border-teal-300 hover:bg-teal-50 transition-colors"
                        >
                          <div
                            className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center`}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-xs text-center text-gray-700">
                            {action.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Empleados de baja hoy */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Empleados de baja hoy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todayEmployees.map((employee, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={employee.avatar} />
                          <AvatarFallback className="bg-gray-200">
                            {employee.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {employee.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {employee.role}
                          </p>
                        </div>
                        <span className="text-sm text-gray-500">
                          {employee.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="col-span-4 space-y-6">
              {/* Tiempo en el trabajo */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Tiempo en el trabajo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-teal-100 text-teal-700">
                          AH
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">
                          Punched Out: 25 de marzo a las 17:13 GMT+5h
                        </p>
                      </div>
                    </div>

                    <div className="text-center py-4">
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        0h 00m Hoy
                      </div>
                      <div className="w-20 h-20 rounded-full border-8 border-orange-400 mx-auto"></div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Esta semana</span>
                        <span className="text-gray-900">0h 00m</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        1 de septiembre - 13 de septiembre
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Últimas noticias */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Últimas noticias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {news.map((item, index) => (
                      <div key={index} className="p-4 bg-orange-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600">{item.date}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Últimos documentos */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Últimos documentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {documents.map((doc, index) => (
                      <div key={index} className="p-4 bg-red-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">
                          {doc.title}
                        </h4>
                        <p className="text-sm text-gray-600">{doc.date}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
