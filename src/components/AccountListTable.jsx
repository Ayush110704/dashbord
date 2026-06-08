import React, { useState } from 'react';
import { Ellipsis, FileSpreadsheet } from "lucide-react";
import * as XLSX from "xlsx";


const AccountListTable = () => {
  // Sample data  
  const initialAccounts = [
    { name: "Freda", email: "fwinger0@fc2.com", phone: "5967957999", website: "", industry: "", status: true, remark: "" },
    { name: "Aloysius", email: "amellanby1@lycos.com", phone: "4988111631", website: "http://sun.com", industry: "Real Estate Investment Trusts", status: false, remark: "nulla nisl nunc nisl duis" },
    { name: "Dalli", email: "dhurnel2@reference.com", phone: "9919131652", website: "http://51.la", industry: "Hospitals/Nursing Management", status: false, remark: "" },
    { name: "Kort", email: "kirtitam3@isakura.ne.jp", phone: "4928500329", website: "http://wakamart.com", industry: "EDP Services", status: false, remark: "id omare imperdiet" },
    { name: "Heall", email: "hsillow4@pinterest.com", phone: "3862338325", website: "http://kl.edu", industry: "n/a", status: false, remark: "auctor gravida sem" },
    { name: "Shienee", email: "sjseamind5@igcportal.com", phone: "4335616798", website: "https://amazon.com", industry: "Automotive Aftermarket", status: false, remark: "quis turpis" },
    { name: "Hildegarde", email: "hdurdry6@myqol.com", phone: "8059808180", website: "https://huffingtonpost.com", industry: "Industrial Specialties", status: true, remark: "" },
    { name: "Hulda", email: "horuickshank7@answers.com", phone: "8705495500", website: "https://yandex.ru", industry: "Package Goods/Consmetics", status: true, remark: "plata dictumst aliquam" },
    { name: "Shae", email: "stales8@google.pl", phone: "462674455", website: "http://mayodinic.com", industry: "Industrial Machinery/Components", status: true, remark: "eget orci vehicula" },
    { name: "Jana", email: "jhug4k@wikispaces.com", phone: "4222905888", website: "https://ugem.jp", industry: "n/a", status: true, remark: "eu est" },
     { name: "Freda", email: "fwinger0@fc2.com", phone: "5967957999", website: "", industry: "", status: true, remark: "" },
     
  ];

  const [accounts, setAccounts] = useState(initialAccounts);
  const [currentPage, setCurrentPage] = useState(1);
  const [goToPage, setGoToPage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [openMenu, setOpenMenu] = useState(null);
  const itemsPerPage = 10;
  

  const filteredAccounts = accounts.filter(account =>
    account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.phone.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentAccounts = filteredAccounts.slice(indexOfFirstItem, indexOfLastItem);

  const handleGoToPage = (e) => {
    e.preventDefault();
    const pageNumber = parseInt(goToPage);
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      setGoToPage('');
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleEdit = (accountName) => {
    alert(`Edit account: ${accountName}`);
  };

  const handleDelete = (accountName) => {
    if (window.confirm(`Are you sure you want to delete ${accountName}?`)) {
      setAccounts(accounts.filter(acc => acc.name !== accountName));
    }
  };

  const handleView = (accountName) => {
    alert(`View account details for: ${accountName}`);
  };

  const handleCreate = () => {
    alert('Create new account');
  };


  const handleDownloadExcel = () => {
    const exportData = filteredAccounts.map(account => ({
      "Account Name": account.name,
      Email: account.email,
      "Phone No": account.phone,
      Website: account.website,
      Industry: account.industry,
      Status: account.status ? "Active" : "Inactive",
      Remark: account.remark,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Accounts"
    );

    XLSX.writeFile(
      workbook,
      `accounts_${new Date().toISOString().split("T")[0]}.xlsx`
    );
  };


  return (
    <div className="p-2 sm:p-4 md:p-6 mt-10 md:mt-0">
      {/* Main Container */}
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">

        {/* Header Section  */}
       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Account</span>
            <button
              onClick={handleCreate}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Create
            </button>
          </div>
        </div>

        {/* Second Row View, and Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border-b border-gray-200">
          <span className="text-sm font-medium text-gray-700">Account Lists <br />Here's a list of your accounts</span>
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleDownloadExcel}
              className="bg-green-600  p-1 rounded-md  transition-colors text-sm font-medium flex justify-center items-center text-white hover:bg-green-700"
            >
              <FileSpreadsheet size={23} className="inline-block " />
            </button>

            <button className="border border-gray-300 bg-white text-gray-700 px-4 py-1.5 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium">
              View
            </button>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Here..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
               className="pl-9 pr-4 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 w-full md:w-64"
              />
              <svg className="absolute left-3 top-2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>


        {/* Table */}
        <div className="w-full overflow-x-auto">
          <table className="min-w-[1000px] w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Account Name</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Phone No.</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Website</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Industry</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Account Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Remark</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {currentAccounts.map((account, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-gray-800">{account.name}</td>
                  <td className="py-2.5 px-4 text-gray-600">{account.email}</td>
                  <td className="py-2.5 px-4 text-gray-600">{account.phone}</td>
                  <td className="py-2.5 px-4">
                    {account.website ? (
                      <a href={account.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                        {account.website.length > 25 ? account.website.substring(0, 22) + '...' : account.website}
                      </a>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-gray-600">{account.industry || <span className="text-gray-400">-</span>}</td>
                  <td className="py-2.5 px-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${account.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                      {account.status ? 'true' : 'false'}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-gray-500 max-w-50 truncate">
                    {account.remark || <span className="text-gray-400">-</span>}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <div className="relative">
                      <button
                        onClick={() =>
                          setOpenMenu(openMenu === account.name ? null : account.name)
                        }
                        className="p-1.5 text-gray-500 hover:bg-gray-100 rounded"
                      >
                        <Ellipsis size={18} />
                      </button>

                      {openMenu === account.name && (
                        <div className="absolute right-0 mt-2 w-44 p-2 bg-white border rounded-lg shadow-lg z-50 flex justify-around items-center">
                          <button
                            onClick={() => {
                              handleEdit(account.name);
                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-1 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600"
                          >
                            ✏️ Edit
                          </button>

                          <button
                            onClick={() => {
                              handleDelete(account.name);
                              setOpenMenu(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-1 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-gray-200 bg-white px-4 py-3">
         <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex  flex-wrap items-center gap-2">
              <button onClick={handlePrevious} disabled={currentPage === 1} className="px-3 py-1 border border-gray-300 bg-white rounded-md text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
                Previous
              </button>
              <div className="flex gap-1">
                {currentPage > 2 && <span className="px-2 py-1 text-gray-400">...</span>}
                {currentPage > 1 && (
                  <button onClick={() => setCurrentPage(currentPage - 1)} className="px-3 py-1 border border-gray-300 bg-white rounded-md text-sm text-gray-700 hover:bg-gray-50">
                    {currentPage - 1}
                  </button>
                )}
                <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm">{currentPage}</button>
                {currentPage < totalPages && (
                  <button onClick={() => setCurrentPage(currentPage + 1)} className="px-3 py-1 border border-gray-300 bg-white rounded-md text-sm text-gray-700 hover:bg-gray-50">
                    {currentPage + 1}
                  </button>
                )}
                {currentPage < totalPages - 1 && <span className="px-2 py-1 text-gray-400">...</span>}
              </div>
              <button onClick={handleNext} disabled={currentPage === totalPages} className="px-3 py-1 border border-gray-300 bg-white rounded-md text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
                Next
              </button>
          <form
             onSubmit={handleGoToPage}
                 className="flex flex-wrap items-center gap-2 md:ml-2 md:pl-3 md:border-l border-gray-200">
                <span className="text-sm text-gray-500">Go to page:</span>
                <input type="number" value={goToPage} onChange={(e) => setGoToPage(e.target.value)} min="1" max={totalPages} className="w-16 px-2 py-1 border border-gray-300 rounded-md text-sm text-center focus:outline-none focus:ring-1 focus:ring-blue-500" />
                <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">Go</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountListTable;