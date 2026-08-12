export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-bold text-gray-800">Smart ERP - Suivi Flotte</h2>
      <div className="flex items-center space-x-3">
        <span className="w-3 h-3 bg-green-500 rounded-full inline-block"></span>
        <span className="text-sm font-medium text-gray-600">API Connectée</span>
      </div>
    </header>
  );
}