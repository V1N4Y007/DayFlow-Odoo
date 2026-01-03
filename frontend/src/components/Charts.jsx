import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar } from 'recharts';
import { motion } from 'framer-motion';

const COLORS = {
    primary: '#6366f1',
    secondary: '#ec4899',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    purple: '#8b5cf6',
    cyan: '#06b6d4',
    blue: '#3b82f6',
    pink: '#ec4899'
};

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900/95 backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-2xl">
                <p className="text-white font-semibold mb-2">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} className="text-sm" style={{ color: entry.color }}>
                        {entry.name}: <span className="font-bold">{typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}</span>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

// Attendance Trend Line Chart
export const AttendanceTrendChart = ({ data }) => {
    // Generate sample data if none provided
    const chartData = data && data.length > 0 ? data : [
        { day: 'Mon', present: 45 },
        { day: 'Tue', present: 48 },
        { day: 'Wed', present: 42 },
        { day: 'Thu', present: 50 },
        { day: 'Fri', present: 47 },
        { day: 'Sat', present: 20 },
        { day: 'Sun', present: 15 }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={COLORS.success} stopOpacity={0.4}/>
                            <stop offset="95%" stopColor={COLORS.success} stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                        dataKey="day" 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px', fontWeight: 500 }}
                    />
                    <YAxis 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                        type="monotone" 
                        dataKey="present" 
                        stroke={COLORS.success} 
                        fillOpacity={1}
                        fill="url(#colorPresent)"
                        strokeWidth={3}
                        dot={{ fill: COLORS.success, r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

// Leave Status Pie Chart
export const LeaveBreakdownChart = ({ data }) => {
    const chartData = [
        { name: 'Approved', value: data?.approved || 0, color: COLORS.success },
        { name: 'Pending', value: data?.pending || 0, color: COLORS.warning },
        { name: 'Rejected', value: data?.rejected || 0, color: COLORS.error }
    ].filter(item => item.value > 0);

    if (!data || (data.approved === 0 && data.pending === 0 && data.rejected === 0)) {
        return (
            <div className="flex items-center justify-center h-64 text-slate-500">
                No leave data available
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={90}
                        innerRadius={50}
                        fill="#8884d8"
                        dataKey="value"
                        paddingAngle={2}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                        wrapperStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                        iconType="circle"
                    />
                </PieChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

// Payroll Trend Bar Chart
export const PayrollTrendChart = ({ data }) => {
    // Generate sample data if none provided
    const chartData = data && data.length > 0 ? data : [
        { month: 'Jan', amount: 125000 },
        { month: 'Feb', amount: 132000 },
        { month: 'Mar', amount: 128000 },
        { month: 'Apr', amount: 140000 },
        { month: 'May', amount: 135000 },
        { month: 'Jun', amount: 145000 }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8}/>
                            <stop offset="95%" stopColor={COLORS.secondary} stopOpacity={0.8}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                        dataKey="month" 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px', fontWeight: 500 }}
                    />
                    <YAxis 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                        dataKey="amount" 
                        fill="url(#colorAmount)"
                        radius={[8, 8, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

// Employee Distribution Chart
export const EmployeeDistributionChart = ({ data }) => {
    // Generate sample data if none provided
    const chartData = data && data.length > 0 ? data : [
        { name: 'Engineering', value: 25 },
        { name: 'Sales', value: 18 },
        { name: 'Marketing', value: 12 },
        { name: 'HR', value: 8 },
        { name: 'Finance', value: 10 }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
        >
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 10, left: 80, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorDistribution" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="5%" stopColor={COLORS.purple} stopOpacity={0.8}/>
                            <stop offset="95%" stopColor={COLORS.pink} stopOpacity={0.8}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis type="number" stroke="#94a3b8" style={{ fontSize: '12px' }} />
                    <YAxis 
                        dataKey="name" 
                        type="category" 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px', fontWeight: 500 }}
                        width={70}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                        dataKey="value" 
                        fill="url(#colorDistribution)"
                        radius={[0, 8, 8, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

// Employee Attendance Status Chart
export const EmployeeAttendanceChart = ({ data }) => {
    // Generate sample data if none provided
    const chartData = data && data.length > 0 ? data : [
        { day: 'Mon', status: 'PRESENT' },
        { day: 'Tue', status: 'PRESENT' },
        { day: 'Wed', status: 'PRESENT' },
        { day: 'Thu', status: 'ABSENT' },
        { day: 'Fri', status: 'PRESENT' },
        { day: 'Sat', status: 'PRESENT' },
        { day: 'Sun', status: 'PRESENT' }
    ].map(item => ({
        ...item,
        present: item.status === 'PRESENT' ? 1 : 0,
        absent: item.status === 'ABSENT' ? 1 : 0
    }));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                        dataKey="day" 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px', fontWeight: 500 }}
                    />
                    <YAxis 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                        wrapperStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                        iconType="square"
                    />
                    <Bar dataKey="present" stackId="a" fill={COLORS.success} radius={[0, 0, 0, 0]} name="Present" />
                    <Bar dataKey="absent" stackId="a" fill={COLORS.error} radius={[0, 0, 0, 0]} name="Absent" />
                </BarChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

// Department Performance Chart
export const DepartmentPerformanceChart = ({ data }) => {
    const chartData = data && data.length > 0 ? data : [
        { department: 'Engineering', performance: 92, attendance: 95 },
        { department: 'Sales', performance: 88, attendance: 90 },
        { department: 'Marketing', performance: 85, attendance: 88 },
        { department: 'HR', performance: 90, attendance: 92 }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                        dataKey="department" 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px', fontWeight: 500 }}
                    />
                    <YAxis 
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                        domain={[0, 100]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                        wrapperStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                    />
                    <Bar dataKey="performance" fill={COLORS.blue} radius={[8, 8, 0, 0]} name="Performance %" />
                    <Bar dataKey="attendance" fill={COLORS.cyan} radius={[8, 8, 0, 0]} name="Attendance %" />
                </BarChart>
            </ResponsiveContainer>
        </motion.div>
    );
};

// Monthly Attendance Heatmap
export const AttendanceHeatmap = ({ data }) => {
    // This would be a calendar-style heatmap
    const weeks = data || Array.from({ length: 4 }, (_, i) => ({
        week: i + 1,
        present: Math.floor(Math.random() * 5) + 1,
        absent: Math.floor(Math.random() * 2)
    }));

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-2"
        >
            {weeks.map((week, idx) => (
                <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 w-12">Week {week.week}</span>
                    <div className="flex gap-1 flex-1">
                        {Array.from({ length: 7 }).map((_, dayIdx) => {
                            const isPresent = dayIdx < week.present;
                            return (
                                <div
                                    key={dayIdx}
                                    className={`h-8 flex-1 rounded ${
                                        isPresent 
                                            ? 'bg-green-500/60 hover:bg-green-500/80' 
                                            : 'bg-slate-700/30 hover:bg-slate-700/50'
                                    } transition-colors cursor-pointer`}
                                    title={`Day ${dayIdx + 1}: ${isPresent ? 'Present' : 'Absent'}`}
                                />
                            );
                        })}
                    </div>
                </div>
            ))}
        </motion.div>
    );
};
