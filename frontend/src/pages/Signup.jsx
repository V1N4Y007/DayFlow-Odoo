import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Briefcase, ArrowRight, Loader2, IdCard, Shield, Users } from "lucide-react";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: "",
        employeeId: "",
        email: "",
        password: "",
        role: "EMPLOYEE",
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        try {
            await register(formData);
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden my-10">
            {/* Background Blobs */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-pink-600/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]" />

            <div className="glass-card w-full max-w-md p-8 relative z-10 border border-white/20">
                <div className="flex justify-center mb-6">
                    <div className="bg-pink-500 p-3 rounded-xl shadow-lg shadow-pink-600/30">
                        <User className="w-8 h-8 text-white" />
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-center mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Join Dayflow</h2>
                <p className="text-slate-400 text-center mb-8">Create your employee profile and get started</p>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Full Name</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="glass-input w-full"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Employee ID</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="EMP-001"
                                className="glass-input w-full"
                                value={formData.employeeId}
                                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="you@company.com"
                                className="glass-input w-full"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
                        <div className="relative">
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="glass-input w-full"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Select Role</label>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { value: "EMPLOYEE", label: "Employee", icon: Briefcase, color: "blue" },
                                { value: "HR", label: "HR", icon: Users, color: "purple" },
                                { value: "ADMIN", label: "Admin", icon: Shield, color: "amber" }
                            ].map((role) => {
                                const Icon = role.icon;
                                const isSelected = formData.role === role.value;
                                
                                let borderClass, bgClass, textClass;
                                if (isSelected) {
                                    if (role.color === 'blue') {
                                        borderClass = "border-blue-500";
                                        bgClass = "bg-blue-500/20";
                                        textClass = "text-blue-400";
                                    } else if (role.color === 'purple') {
                                        borderClass = "border-purple-500";
                                        bgClass = "bg-purple-500/20";
                                        textClass = "text-purple-400";
                                    } else {
                                        borderClass = "border-amber-500";
                                        bgClass = "bg-amber-500/20";
                                        textClass = "text-amber-400";
                                    }
                                }
                                
                                return (
                                    <button
                                        key={role.value}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, role: role.value })}
                                        className={`p-4 rounded-xl border-2 transition-all ${
                                            isSelected
                                                ? `${borderClass} ${bgClass} shadow-lg`
                                                : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                                        }`}
                                    >
                                        <Icon className={`w-6 h-6 mx-auto mb-2 ${
                                            isSelected ? textClass : "text-slate-400"
                                        }`} />
                                        <span className={`text-sm font-semibold block ${
                                            isSelected ? textClass : "text-slate-400"
                                        }`}>
                                            {role.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full glass-button flex items-center justify-center gap-2 mt-4 bg-pink-600 hover:bg-pink-500 shadow-pink-500/20"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Account"}
                        {!isLoading && <ArrowRight className="w-4 h-4" />}
                    </button>
                </form>

                <p className="text-center mt-6 text-slate-400 text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="text-pink-400 hover:text-pink-300 font-medium transition-colors">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
