import { useState } from "react";

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState("account");
  const [focusedInput, setFocusedInput] = useState(null);

  const tabs = [
    { id: "account", label: "Account Details", icon: "account_circle" },
    { id: "security", label: "Security", icon: "shield" },
    { id: "orders", label: "My Orders", icon: "package_2" },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  return (
    <main className="pt-2xl pb-xl max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop mt-xl">
      <section className="mb-xl">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-xs">Profile</h1>
        <p className="text-on-surface-variant font-body-lg">
          Manage your personal preferences, orders, and digital assets.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        <aside className="lg:col-span-3 glass-card rounded-xl p-md sticky top-24">
          <nav className="flex flex-col gap-xs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`flex items-center gap-md p-md rounded-lg transition-all duration-300 text-left ${
                  activeTab === tab.id
                    ? "bg-primary-container text-on-primary-container font-medium"
                    : "text-on-surface-variant hover:bg-surface-container"
                }`}
                onClick={() => handleTabClick(tab.id)}
              >
                <span className="material-symbols-outlined">{tab.icon}</span>
                <span className="font-label-md text-label-md">{tab.label}</span>
              </button>
            ))}
            <button className="flex items-center gap-md p-md rounded-lg text-error hover:bg-error-container/20 transition-all duration-300 text-left mt-md border-t border-outline-variant/10 pt-lg">
              <span className="material-symbols-outlined">logout</span>
              <span className="font-label-md text-label-md">Logout</span>
            </button>
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-lg">
          {activeTab === "account" && (
            <div className="space-y-lg">
              <div className="glass-card rounded-xl p-xl flex flex-col md:flex-row gap-xl items-center">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      className="w-full h-full object-cover"
                      alt="Julian Vance"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXnSV_4PDqLjuh8nL4ZWOALbsUzaju3_Qeqxie5_wzdWtk44K6iGFik7c5wlBVsJE_DXCyrLVh3KkR0qAedAmDiDCnKbgMzsZlW9eh8AdVRPhb0VA-MLpuPJOQn8B-B5ZtIXeJNgV9j4HEod8sbss6ZsyvTvxImuq0EqxJ7KWZBwh2qssht9OJv3v55mrMMMuLl9s_o-v4HW00z_ugbW2t-lsyVqjSHuAPGCiqyr8NVZ7DQNnQSvOvF5LD6fZ-16SmCtoXVJ6q53c"
                    />
                  </div>
                  <button className="absolute bottom-0 right-0 bg-primary text-on-primary p-xs rounded-full shadow-lg hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-sm">edit</span>
                  </button>
                </div>
                <div className="text-center md:text-left">
                  <h2 className="font-headline-md text-headline-md text-on-surface">Julian Vance</h2>
                  <p className="text-on-surface-variant font-body-md mb-md">Member since November 2023</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-sm">
                    <span className="bg-primary/10 text-primary px-md py-xs rounded-full font-label-sm text-label-sm">Platinum Member</span>
                    <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-md py-xs rounded-full font-label-sm text-label-sm">Free Shipping</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div className="glass-card rounded-xl p-lg">
                  <h3 className="font-title-sm text-title-sm mb-lg flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary">person</span> Personal Information
                  </h3>
                  <div className="space-y-md">
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-sm text-label-sm text-outline">Full Name</label>
                      <input
                        className="bg-surface-container-low border-none rounded-lg p-md text-on-surface focus:ring-1 focus:ring-primary w-full transition-all"
                        type="text"
                        defaultValue="Julian Vance"
                        onFocus={() => setFocusedInput("fullName")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-sm text-label-sm text-outline">Email Address</label>
                      <input
                        className="bg-surface-container-low border-none rounded-lg p-md text-on-surface focus:ring-1 focus:ring-primary w-full transition-all"
                        type="email"
                        defaultValue="julian.vance@aura.design"
                        onFocus={() => setFocusedInput("email")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-sm text-label-sm text-outline">Phone Number</label>
                      <input
                        className="bg-surface-container-low border-none rounded-lg p-md text-on-surface focus:ring-1 focus:ring-primary w-full transition-all"
                        type="tel"
                        defaultValue="+1 (555) 902-3482"
                        onFocus={() => setFocusedInput("phone")}
                        onBlur={() => setFocusedInput(null)}
                      />
                    </div>
                  </div>
                  <button className="mt-xl w-full bg-primary text-on-primary py-md rounded-lg font-label-md hover:translate-y-[-2px] hover:shadow-lg transition-all active:scale-95">Update Profile</button>
                </div>

                <div className="glass-card rounded-xl p-lg flex flex-col">
                  <h3 className="font-title-sm text-title-sm mb-lg flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary">credit_card</span> Payment Methods
                  </h3>
                  <div className="space-y-md flex-grow">
                    <div className="p-md rounded-xl border border-outline-variant/30 flex justify-between items-center group hover:border-primary/50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-md">
                        <div className="w-12 h-8 bg-surface-variant rounded flex items-center justify-center">
                          <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
                        </div>
                        <div>
                          <p className="font-label-md text-on-surface">Visa ending in 4242</p>
                          <p className="font-label-sm text-outline">Expires 12/26</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">check_circle</span>
                    </div>
                    <div className="p-md rounded-xl border border-outline-variant/30 flex justify-between items-center opacity-50">
                      <div className="flex items-center gap-md">
                        <div className="w-12 h-8 bg-surface-variant rounded flex items-center justify-center">
                          <span className="material-symbols-outlined text-on-surface-variant">account_balance_wallet</span>
                        </div>
                        <div>
                          <p className="font-label-md text-on-surface">Mastercard ending in 8801</p>
                          <p className="font-label-sm text-outline">Expired</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="mt-xl flex items-center justify-center gap-sm text-primary font-label-md py-md rounded-lg border border-primary/20 hover:bg-primary/5 transition-all">
                    <span className="material-symbols-outlined text-sm">add</span> Add New Card
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-lg">
                <div className="flex justify-between items-center mb-lg">
                  <h3 className="font-title-sm text-title-sm flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary">location_on</span> Shipping Addresses
                  </h3>
                  <button className="text-primary font-label-sm hover:underline">Manage All</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="p-md rounded-xl border-2 border-primary bg-primary/5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-sm">
                        <span className="font-label-sm bg-primary text-on-primary px-sm py-xs rounded">Primary</span>
                        <button className="text-outline hover:text-primary"><span className="material-symbols-outlined text-sm">edit</span></button>
                      </div>
                      <p className="font-label-md text-on-surface mb-xs">Home Office</p>
                      <p className="text-on-surface-variant font-label-sm">742 Evergreen Terrace<br/>Springfield, OR 97403</p>
                    </div>
                  </div>
                  <div className="p-md rounded-xl border border-outline-variant/30 hover:border-primary/30 transition-all group flex flex-col justify-between">
                    <div>
                      <div className="flex justify-end items-start mb-sm">
                        <button className="text-outline hover:text-primary"><span className="material-symbols-outlined text-sm">edit</span></button>
                      </div>
                      <p className="font-label-md text-on-surface mb-xs">City Loft</p>
                      <p className="text-on-surface-variant font-label-sm">42 Wallaby Way<br/>Sydney, NSW 2000</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-lg">
              <div className="glass-card rounded-xl p-lg">
                <h3 className="font-title-sm text-title-sm mb-lg">Security Settings</h3>
                <div className="space-y-xl">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-label-md text-on-surface">Password</p>
                      <p className="text-on-surface-variant font-label-sm">Last changed 4 months ago</p>
                    </div>
                    <button className="border border-outline-variant/30 px-md py-sm rounded-lg font-label-md hover:bg-surface-variant transition-all">Change Password</button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-label-md text-on-surface">Two-Factor Authentication</p>
                      <p className="text-on-surface-variant font-label-sm">Add an extra layer of security to your account</p>
                    </div>
                    <div className="relative inline-block w-12 h-6 rounded-full bg-primary/20 cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full shadow-sm"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-label-md text-on-surface">Active Sessions</p>
                      <p className="text-on-surface-variant font-label-sm">2 devices currently logged in</p>
                    </div>
                    <button className="text-primary font-label-md">View All</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-lg">
              <div className="flex gap-md mb-md overflow-x-auto pb-sm custom-scrollbar">
                <button className="whitespace-nowrap bg-primary text-on-primary px-lg py-sm rounded-full font-label-sm">All Orders</button>
                <button className="whitespace-nowrap bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-sm hover:bg-surface-variant transition-all">Processing</button>
                <button className="whitespace-nowrap bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-sm hover:bg-surface-variant transition-all">Shipped</button>
                <button className="whitespace-nowrap bg-surface-container-high text-on-surface-variant px-lg py-sm rounded-full font-label-sm hover:bg-surface-variant transition-all">Delivered</button>
              </div>

              <div className="space-y-md">
                <div className="glass-card rounded-xl overflow-hidden">
                  <div className="bg-surface-container-low px-lg py-md flex flex-wrap justify-between items-center gap-md border-b border-outline-variant/10">
                    <div className="flex gap-xl">
                      <div>
                        <p className="font-label-sm text-outline uppercase tracking-wider">Order Placed</p>
                        <p className="font-label-md text-on-surface">Nov 14, 2023</p>
                      </div>
                      <div>
                        <p className="font-label-sm text-outline uppercase tracking-wider">Total</p>
                        <p className="font-label-md text-on-surface">$1,499.00</p>
                      </div>
                      <div>
                        <p className="font-label-sm text-outline uppercase tracking-wider">Order #</p>
                        <p className="font-label-md text-on-surface">AU-89021-X</p>
                      </div>
                    </div>
                    <button className="text-primary font-label-md flex items-center gap-xs">View Details <span className="material-symbols-outlined text-sm">chevron_right</span></button>
                  </div>
                  <div className="p-lg flex flex-col md:flex-row gap-lg items-center">
                    <div className="w-24 h-24 bg-surface-variant rounded-lg overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg8L1niPgw9QSq5lpWhU0lpHz1eLjvu5A2CsNxTEyeBw5USsGdDoazig7M6WTl525r_M5kHwGmYDmBC5yLL--s_F7IuCbFfrjNLlE2NiwKnq--w-OyuMKY1fELavmQgkJWxAMVpVPBp3IOlRwUPObxs7zpdvltGiGizAUU8LhP-XT0oLCB7wit-8Lxrmt2OPJU5lytJbosxaY8J-vIRuS1DQKHU9wdTGw02_zeklkAae5Sq4XFK0MjUausovRoL6P_-GaEhWCuJJ4" />
                    </div>
                    <div className="flex-grow text-center md:text-left">
                      <p className="font-title-sm text-title-sm text-on-surface">Aura Flux Z-1 Wireless Headphones</p>
                      <p className="text-on-surface-variant font-body-md">Midnight Indigo / Limited Edition</p>
                      <p className="mt-sm font-label-md text-tertiary">Shipped • Arrives Nov 19</p>
                    </div>
                    <button className="bg-surface-variant text-on-surface-variant px-xl py-md rounded-lg font-label-md hover:bg-outline-variant/40 transition-all w-full md:w-auto">Track Package</button>
                  </div>
                </div>

                <div className="glass-card rounded-xl overflow-hidden opacity-80 hover:opacity-100 transition-opacity">
                  <div className="bg-surface-container-low px-lg py-md flex flex-wrap justify-between items-center gap-md border-b border-outline-variant/10">
                    <div className="flex gap-xl">
                      <div>
                        <p className="font-label-sm text-outline uppercase tracking-wider">Order Placed</p>
                        <p className="font-label-md text-on-surface">Oct 22, 2023</p>
                      </div>
                      <div>
                        <p className="font-label-sm text-outline uppercase tracking-wider">Total</p>
                        <p className="font-label-md text-on-surface">$245.00</p>
                      </div>
                      <div>
                        <p className="font-label-sm text-outline uppercase tracking-wider">Order #</p>
                        <p className="font-label-md text-on-surface">AU-76512-Y</p>
                      </div>
                    </div>
                    <button className="text-primary font-label-md flex items-center gap-xs">View Details <span className="material-symbols-outlined text-sm">chevron_right</span></button>
                  </div>
                  <div className="p-lg flex flex-col md:flex-row gap-lg items-center">
                    <div className="w-24 h-24 bg-surface-variant rounded-lg overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKoJYsICG1UVz6MLJ-Obq7BqprgJdja1vwYXhY7LeQ-Cyjc3G3E3qWPIcZW5fV2HDgTq9GVrBhoB7-g4Rc3S3U2n8i-BxV7Kjihkd4LTM5K9ezunE0fr5Qqwj52H8-x8FfyDuxn5GBGDgT0S5Fa3mAV1IEWmwI_Y5B8jB-5cdBPT6dg6HKlthR2tLioB6dBt20cRXGVroz8BjZQnxXmrYfrofoplepl_t4bAYGlpqhwVRTrZBaR6xOKVQLFxz8ucBenX4lSzl0NaM" />
                    </div>
                    <div className="flex-grow text-center md:text-left">
                      <p className="font-title-sm text-title-sm text-on-surface">Aura Minimalist Timepiece</p>
                      <p className="text-on-surface-variant font-body-md">Silver / White Leather</p>
                      <p className="mt-sm font-label-md text-on-surface-variant">Delivered Oct 26, 2023</p>
                    </div>
                    <button className="bg-surface-variant text-on-surface-variant px-xl py-md rounded-lg font-label-md hover:bg-outline-variant/40 transition-all w-full md:w-auto">Buy it again</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default AccountPage;