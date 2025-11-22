import { Link } from "react-router-dom";
import { Package, Users } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <nav className="border-b border-border">
        <div className="px-6 py-4 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              SM
            </div>
            <span className="text-2xl font-bold text-primary">StockMaster</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-12">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl font-bold text-primary mb-4">
            Inventory Management Made Simple
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            StockMaster is your centralized platform for managing receipts, deliveries,
            stock transfers, and complete inventory visibility across all warehouses.
          </p>

          {/* Role Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Warehouse Staff Card */}
            <div className="bg-white border-2 border-primary rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Package className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">Warehouse Staff</h2>
              <p className="text-muted-foreground mb-8 text-sm">
                Pick goods for delivery, receive from vendors, perform internal transfers,
                and manage daily inventory operations.
              </p>
              <div className="space-y-3 text-sm text-left mb-8">
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Process receipts and deliveries</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Internal stock transfers</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Stock adjustments & physical counts</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>View movement history</span>
                </p>
              </div>
              <Link
                to="/login?role=warehouse-staff"
                className="block w-full bg-accent text-accent-foreground font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors text-center"
              >
                Login as Staff
              </Link>
              <Link
                to="/signup?role=warehouse-staff"
                className="block w-full mt-3 border-2 border-primary text-primary font-bold py-3 rounded-lg hover:bg-blue-50 transition-colors text-center"
              >
                Sign Up
              </Link>
            </div>

            {/* Inventory Manager Card */}
            <div className="bg-white border-2 border-primary rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">Inventory Manager</h2>
              <p className="text-muted-foreground mb-8 text-sm">
                Approve operations, manage warehouses, monitor stock levels, and make
                strategic inventory decisions.
              </p>
              <div className="space-y-3 text-sm text-left mb-8">
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Approve receipts & deliveries</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Manage warehouses & locations</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>Monitor stock across locations</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>View KPIs & insights</span>
                </p>
              </div>
              <Link
                to="/login?role=inventory-manager"
                className="block w-full bg-accent text-accent-foreground font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors text-center"
              >
                Login as Manager
              </Link>
              <Link
                to="/signup?role=inventory-manager"
                className="block w-full mt-3 border-2 border-primary text-primary font-bold py-3 rounded-lg hover:bg-blue-50 transition-colors text-center"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Features Overview */}
          <div className="bg-blue-50 border-2 border-primary rounded-xl p-8">
            <h3 className="text-xl font-bold text-primary mb-6">Platform Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
              <div>
                <p className="font-bold text-primary mb-2">📦 Receipts</p>
                <p className="text-muted-foreground">Incoming goods management</p>
              </div>
              <div>
                <p className="font-bold text-primary mb-2">🚚 Deliveries</p>
                <p className="text-muted-foreground">Outgoing goods tracking</p>
              </div>
              <div>
                <p className="font-bold text-primary mb-2">📊 Stock</p>
                <p className="text-muted-foreground">Real-time inventory levels</p>
              </div>
              <div>
                <p className="font-bold text-primary mb-2">📈 History</p>
                <p className="text-muted-foreground">Complete movement ledger</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
