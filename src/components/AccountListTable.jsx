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

  const handleSubmit = () => {
    alert('Account created successfully');
  };

  const [activeView, setActiveView] = useState("create")

  const [activeFormView, setActiveFormView] = useState("Personal")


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
            <button className={`text-sm font-medium text-gray-700 px-4 py-1.5 rounded-md ${activeView === "Account" ? " bg-blue-600 text-white" : " text-gray-700"} transition-colors`}
              onClick={() => setActiveView("Account")}
            >Account</button>
            <button
              onClick={() => setActiveView("create")}
              className={` text-gray-700 px-4 py-1.5 rounded-md transition-colors text-sm font-medium ${activeView === "create" ? "bg-blue-600 text-white" : " text-gray-700"}`}
            >
              Create
            </button>
          </div>
        </div>

        {/* Second Row View, and Search */}
        <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border-b border-gray-200 ${activeView === "Account" ? "block" : "hidden"}`}>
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
        {activeView === "Account" && (
          <div className="w-full overflow-x-auto">
            <table className="min-w-250 w-full text-sm">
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
        )}

        {activeView === "create" && (
          <div className="p-2">
            <div className=" flex justify-between ">
              <div className="flex flex-col md:flex-row  bg-gray-300 w-[350px] h-14 p-2 justify-between rounded-xl ">
                <button
                  onClick={() => setActiveFormView("Personal")}
                  className={` px-3 rounded-md text-sm font-medium ${activeFormView === "Personal" ? "bg-gray-100 text-gray-700" : "text-gray-700"}`}


                >Personal</button>
                <button
                  onClick={() => setActiveFormView("Education")}
                  className={` px-3 rounded-md text-sm font-medium ${activeFormView === "Education" ? "bg-gray-100 text-gray-700" : "text-gray-700"}`}
                >
                  Education
                </button>
                <button
                  onClick={() => setActiveFormView("Experience")}
                  className={` px-3 rounded-md text-sm font-medium ${activeFormView === "Experience" ? "bg-gray-100 text-gray-700" : "text-gray-700"}`}
                >
                  Experience
                </button>
                <button
                  onClick={() => setActiveFormView("Other")}
                  className={`px-4 rounded-md text-sm font-medium ${activeFormView === "Other" ? "bg-gray-100 text-gray-700" : "text-gray-700"}`}
                >
                  Other</button>

              </div>

              <div className="flex items-center gap-3 p-2">
                <button className="bg-blue-500 px-3 py-1.5 text-white rounded-md hover:bg-blue-600" onClick={handleSubmit}>
                  Submit
                </button>
                <button className="bg-gray-300 px-3 py-1.5 text-gray-700 rounded-md hover:bg-gray-400 " onClick={() => setActiveFormView("Personal")}>
                  Reset
                </button>
              </div>


            </div>


            {activeFormView === "Personal" && (
              <div className="">
                <div className="mt-2 bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 p-4 rounded-lg">
                  <h2 className="text-2xl font-semibold text-white">Personal Information</h2>
                  <p className="text-white mt-1">This is the personal information form.</p>

                </div>
                <form className="mt-4 w-full">
                  <div className="py-2 px-2 grid grid-cols-3 w-full gap-4 ">
                    {/* First Name */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">FirstName</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter first name" required />
                    </div>
                    {/* Middle Name */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Middle Name</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter last name" required />
                    </div>

                    {/* Last Name */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Last Name</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm  border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter last name" required />
                    </div>

                  </div>

                  <div className="px-2 py-2 grid grid-cols-2 w-full gap-4 ">

                    {/* Email */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter email" required />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Phone</label>
                      <input type="tel" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter phone number" required />
                    </div>
                  </div>

                  <div className="px-2 py-2 grid grid-cols-1 w-full gap-4 ">
                    {/* Address */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Address</label>
                      <textarea type="text" rows="3" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter address" required />
                    </div>
                  </div>

                  <div className="px-2 py-2 grid grid-cols-4 w-full gap-4 ">
                    {/* Coutnry */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Country</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter Country" required />
                    </div>
                    {/* State */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">State</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter state" required />
                    </div>
                    { /* City */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">City</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter city" required />
                    </div>

                    {/* Zip Code */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">Zip Code</label>
                      <input type="text" className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter zip code" required />
                    </div>

                  </div>
                </form>

              </div>

            )
            }
            {activeFormView === "Education" && (
              <div>
                <div className="mt-4 bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 p-4 rounded-lg text-white">
                  <h2 className="text-2xl font-semibold">Education Details</h2>
                  <p className="mt-1">This is the education details form.</p>
                </div>

                {/* Education Form */}
                <form className="mt-4 w-full">


                  {/* Degree Details */}
                  <div className="py-2 px-2 grid grid-cols-3 w-full gap-4">

                    {/* Qualification */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Qualification
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter qualification"
                        required
                      />
                    </div>

                    {/* Degree */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Degree
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter degree"
                        required
                      />
                    </div>

                    {/* Specialization */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Specialization
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter specialization"
                      />
                    </div>

                  </div>

                  {/* Institute Details */}
                  <div className="py-2 px-2 grid grid-cols-2 w-full gap-4">

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Institute / College Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter institute name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        University / Board
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter university/board"
                        required
                      />
                    </div>

                  </div>

                  {/* Passing Details */}
                  <div className="py-2 px-2 grid grid-cols-3 w-full gap-4">

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Passing Year
                      </label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="2025"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Percentage
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="75.50"
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        CGPA
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="8.50"
                      />
                    </div>

                  </div>

                  {/* Additional Information */}
                  <div className="py-2 px-2">

                    <label className="block text-lg font-medium text-gray-700 mb-1">
                      Achievements / Remarks
                    </label>

                    <textarea
                      rows="4"
                      className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Enter achievements, certifications, remarks..."
                    ></textarea>

                  </div>

                </form>

              </div>
            )}

            {activeFormView === "Experience" && (
              <div>
                <div className="mt-4 bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 p-4 rounded-lg text-white">
                  <h2 className="text-2xl font-semibold">Work Experience</h2>
                  <p className=" mt-1">This is the work experience form.</p>
                </div>
                {/* Experience Form */}
                <form className="mt-4 w-full">


                  {/* Job Information */}
                  <div className="py-2 px-2 grid grid-cols-3 w-full gap-4">

                    {/* Job Title */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Job Title
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter job title"
                        required
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter company name"
                        required
                      />
                    </div>

                    {/* Employment Type */}
                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Employment Type
                      </label>
                      <select
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="">Select Type</option>
                        <option>Full Time</option>
                        <option>Part Time</option>
                        <option>Internship</option>
                        <option>Contract</option>
                        <option>Freelance</option>
                      </select>
                    </div>

                  </div>

                  {/* Duration */}
                  <div className="py-2 px-2 grid grid-cols-2 w-full gap-4">

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                  </div>

                  {/* Location */}
                  <div className="py-2 px-2 grid grid-cols-3 w-full gap-4">

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter country"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter state"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter city"
                        required
                      />
                    </div>

                  </div>

                  {/* Salary Information */}
                  <div className="py-2 px-2 grid grid-cols-2 w-full gap-4">

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Current Salary
                      </label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Enter salary"
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-medium text-gray-700 mb-1">
                        Notice Period
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="30 Days"
                      />
                    </div>

                  </div>

                  {/* Responsibilities */}
                  <div className="py-2 px-2">
                    <label className="block text-lg font-medium text-gray-700 mb-1">
                      Job Description / Responsibilities
                    </label>

                    <textarea
                      rows="5"
                      className="w-full px-3 py-2 rounded-md text-sm border border-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Describe your responsibilities, projects, achievements..."
                    />
                  </div>

                </form>

              </div>
            )}

            {activeFormView === "Other" && (
              <div className="mt-4 bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 p-4 rounded-lg text-white">
                <h2 className="text-2xl font-semibold">Other Information</h2>
                <p className=" mt-1">This is the other information form.</p>
              </div>
            )}


          </div>

        )}

        {/* Pagination */}
        <div className={`border-t border-gray-200 bg-white px-4 py-3 ${activeView === "Account" ? "block" : "hidden"}`}>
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