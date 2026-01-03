import { User, Leave, Attendance, Payroll } from "../models/index.js";
import { Op } from "sequelize";

export const getStats = async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        let stats = {};

        if (req.user.role === 'ADMIN') {
            const totalEmployees = await User.count({ where: { role: 'EMPLOYEE' } });
            const pendingLeaves = await Leave.count({ where: { status: 'PENDING' } });

            // Calculate total payroll for current month
            const currentMonth = today.slice(0, 7);
            const payrolls = await Payroll.findAll({ where: { month: currentMonth } });
            const totalPayroll = payrolls.reduce((acc, curr) => acc + curr.netSalary, 0);

            // Count present employees today
            const presentToday = await Attendance.count({
                where: {
                    date: today,
                    status: { [Op.ne]: 'ABSENT' }
                }
            });

            // Attendance trend (last 7 days)
            const attendanceTrend = [];
            for (let i = 6; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                const count = await Attendance.count({
                    where: {
                        date: dateStr,
                        status: { [Op.ne]: 'ABSENT' }
                    }
                });
                attendanceTrend.push({
                    date: dateStr,
                    present: count,
                    day: date.toLocaleDateString('en-US', { weekday: 'short' })
                });
            }

            // Leave status breakdown
            const leaveBreakdown = {
                approved: await Leave.count({ where: { status: 'APPROVED' } }),
                pending: await Leave.count({ where: { status: 'PENDING' } }),
                rejected: await Leave.count({ where: { status: 'REJECTED' } })
            };

            // Monthly payroll trend (last 6 months)
            const payrollTrend = [];
            for (let i = 5; i >= 0; i--) {
                const date = new Date();
                date.setMonth(date.getMonth() - i);
                const monthStr = date.toISOString().slice(0, 7);
                const monthPayrolls = await Payroll.findAll({ where: { month: monthStr } });
                const monthTotal = monthPayrolls.reduce((acc, curr) => acc + curr.netSalary, 0);
                payrollTrend.push({
                    month: date.toLocaleDateString('en-US', { month: 'short' }),
                    amount: monthTotal
                });
            }

            stats = {
                totalEmployees,
                pendingLeaves,
                totalPayroll,
                presentToday,
                attendanceTrend,
                leaveBreakdown,
                payrollTrend
            };
        } else if (req.user.role === 'HR') {
            const totalEmployees = await User.count({ where: { role: 'EMPLOYEE' } });
            const pendingLeaves = await Leave.count({ where: { status: 'PENDING' } });
            
            // HR specific stats
            const activeRecruitments = 0; // Mock data
            const monthHires = 0; // Mock data

            // Leave status breakdown
            const leaveBreakdown = {
                approved: await Leave.count({ where: { status: 'APPROVED' } }),
                pending: await Leave.count({ where: { status: 'PENDING' } }),
                rejected: await Leave.count({ where: { status: 'REJECTED' } })
            };

            // Department/role distribution (mock for now)
            const employeeDistribution = [
                { name: 'Employees', value: totalEmployees },
                { name: 'HR', value: await User.count({ where: { role: 'HR' } }) },
                { name: 'Admin', value: await User.count({ where: { role: 'ADMIN' } }) }
            ];

            stats = {
                totalEmployees,
                pendingLeaves,
                activeRecruitments,
                monthHires,
                leaveBreakdown,
                employeeDistribution
            };
        } else {
            // Employee Stats
            const myAttendance = await Attendance.findOne({
                where: {
                    userId: req.user.id,
                    date: today
                }
            });

            const pendingLeaves = await Leave.count({
                where: {
                    userId: req.user.id,
                    status: 'PENDING'
                }
            });

            const lastPayroll = await Payroll.findOne({
                where: { userId: req.user.id },
                order: [['month', 'DESC']]
            });

            // Count tasks (mock for now, or could be pending leaves?)
            const tasks = 0;

            // Employee attendance trend (last 7 days)
            const attendanceTrend = [];
            for (let i = 6; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                const dayAttendance = await Attendance.findOne({
                    where: {
                        userId: req.user.id,
                        date: dateStr
                    }
                });
                attendanceTrend.push({
                    date: dateStr,
                    status: dayAttendance ? dayAttendance.status : 'ABSENT',
                    day: date.toLocaleDateString('en-US', { weekday: 'short' })
                });
            }

            // Payroll history (last 6 months)
            const payrollHistory = await Payroll.findAll({
                where: { userId: req.user.id },
                order: [['month', 'DESC']],
                limit: 6
            });

            stats = {
                attendanceToday: myAttendance ? myAttendance.status : "Not Marked",
                pendingLeaves,
                netSalary: lastPayroll ? lastPayroll.netSalary : 0,
                tasks,
                attendanceTrend,
                payrollHistory: payrollHistory.map(p => ({
                    month: p.month,
                    amount: p.netSalary
                }))
            };
        }

        // Recent Activity (Last 5 attendance records)
        const recentActivity = await Attendance.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            include: [{
                model: User,
                attributes: ['name']
            }]
        });

        stats.recentActivity = recentActivity;

        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
