import React, { useState } from 'react';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const [activeItem, setActiveItem] = useState('Accounts');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobilemenu, setMobileMenu] = useState(false);

  const menuItems = [
    // { name: 'Dashboard', icon: '📊', hasDropdown: false },
    {
      name: 'Account',
      icon: '👤',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Account Report', icon: '📈' },
        { name: 'Account Upload', icon: '☁️' }
      ]
    },
    { name: 'Contact', icon: '📞', hasDropdown: false },
    { name: 'Lead', icon: '🎯', hasDropdown: false },
    { name: 'Deal', icon: '🤝', hasDropdown: false },
    { name: 'Feedback', icon: '💬', hasDropdown: false }
  ];

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleDropdown = (itemName) => {
    if (openDropdown === itemName) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(itemName);
    }
  };

  const handleMenuItemClick = (itemName, hasDropdown) => {
    if (!hasDropdown) {
      setActiveItem(itemName);
      setOpenDropdown(null);
      setMobileMenu(false);
    }
  };

  const handleDropdownItemClick = (parentName, childName) => {
    setActiveItem(childName);
    setOpenDropdown(null);
    setMobileMenu(false);
  };

  return (
    <>
      <button
        onClick={() => setMobileMenu(true)}
        className="lg:hidden fixed top-4 left-4 z-[60] bg-gray-900 text-white p-2 rounded-lg shadow-lg"
      >
        ☰
      </button>

      {mobilemenu && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 to-gray-800
text-white shadow-xl flex flex-col z-50 transition-all duration-300

${mobilemenu ? 'translate-x-0' : '-translate-x-full'}
lg:translate-x-0

${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
w-64
`}
      >
        {/* Logo/Toggle Button */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700 shrink-0 mt-8 md:mt-0">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-center">DASHBORD</span>
            </div>
          )}
          {isCollapsed && (
            <div className="mx-auto">
              <span className="text-2xl">🏢</span>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors shrink-0"
            title={isCollapsed ? "Expand" : "Collapse"}
          >
            {isCollapsed ? '→' : '←'}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.name}>
                {item.hasDropdown ? (
                  <>
                    {/* Dropdown Toggle Button */}
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 transition-all duration-200 ${activeItem === item.name || openDropdown === item.name
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                        } ${isCollapsed ? 'justify-center' : ''}`}
                      title={isCollapsed ? item.name : ''}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{item.icon}</span>
                        {!isCollapsed && (
                          <span className="text-sm font-medium">{item.name}</span>
                        )}
                      </div>
                      {!isCollapsed && (
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </button>

                    {/* Dropdown Menu */}
                    {!isCollapsed && openDropdown === item.name && (
                      <ul className="bg-gray-800/50 ml-8 space-y-1">
                        {item.dropdownItems.map((dropdownItem) => (
                          <li key={dropdownItem.name}>
                            <button
                              onClick={() => handleDropdownItemClick(item.name, dropdownItem.name)}
                              className={`w-full flex items-center gap-3 px-4 py-2 transition-all duration-200 ${activeItem === dropdownItem.name
                                  ? 'bg-blue-600 text-white'
                                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                }`}
                            >
                              <span className="text-base">{dropdownItem.icon}</span>
                              <span className="text-xs font-medium">{dropdownItem.name}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => handleMenuItemClick(item.name, item.hasDropdown)}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 ${activeItem === item.name
                        ? 'bg-blue-600 text-white border-l-4 border-blue-400'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      } ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? item.name : ''}
                  >
                    <span className="text-xl">{item.icon}</span>
                    {!isCollapsed && (
                      <span className="text-sm font-medium">{item.name}</span>
                    )}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;