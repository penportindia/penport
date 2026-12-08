const CATALOGUE_PROJECTS = [
    {
        name: "School MS",
        website: "https://penportschoolms.vercel.app",
        category: "School Management",
        icon: "bi-mortarboard",
        featured: true,
        impact: "Complete school operations in one dashboard",
        description:
            "A complete school management system designed to manage students, staff, attendance, fees, examinations, transport, communication and school administration from one unified platform.",
        suitableFor: "Schools, academies, private institutions and multi-branch education groups.",
        tags: ["JavaScript", "Firebase", "HTML", "CSS", "Cloud Database"],
        features: [
            {
                title: "Student management",
                description: "Keep each student?s admission and academic information together for quick reference."
            },
            {
                title: "Staff management",
                description: "Maintain staff profiles in one place so administrators can find employee records easily."
            },
            {
                title: "Attendance",
                description: "Record daily attendance and review past entries when preparing summaries."
            },
            {
                title: "Fee collection",
                description: "Record payments and check outstanding balances before following up with families."
            },
            {
                title: "Examination management",
                description: "Organize exams, marks, and results so staff can review records together."
            },
            {
                title: "Report generation",
                description: "Prepare summaries from existing records instead of compiling each report by hand."
            },
            {
                title: "Notifications",
                description: "Share important announcements and updates with the school community."
            },
            {
                title: "Role-based access",
                description: "Give staff access according to their responsibilities, such as teaching or fee administration."
            },
            {
                title: "Dashboard analytics",
                description: "See key school figures together to spot records and activities that need attention."
            }
        ]
    },
    {
        name: "HR Management System",
        category: "HR Management",
        icon: "bi-people",
        featured: true,
        impact: "Manage employees, attendance, salary and HR records",
        description:
            "A professional HR management solution for handling employee profiles, attendance, leave requests, payroll records, documents, roles and performance tracking from a clean admin dashboard.",
        suitableFor:
            "Companies, schools, institutes, agencies, factories, service teams and organizations with staff operations.",
        tags: ["JavaScript", "Firebase", "HTML", "CSS", "Dashboard"],
        features: [
            {
                title: "Employee profiles",
                description: "Keep employee contact and work information in one record."
            },
            {
                title: "Department and role management",
                description: "Group employees by department and track their assigned roles."
            },
            {
                title: "Staff attendance",
                description: "Review staff attendance for a selected day or period."
            },
            {
                title: "Leave management",
                description: "Record leave requests and keep a history of time off."
            },
            {
                title: "Salary records",
                description: "Keep salary records together for payroll review and reference."
            },
            {
                title: "Document storage",
                description: "Attach relevant documents to employee records for easier retrieval."
            },
            {
                title: "Performance notes",
                description: "Record performance observations to refer to during reviews."
            },
            {
                title: "HR reports",
                description: "Summarize workforce, attendance, and leave information for HR review."
            },
            {
                title: "Admin dashboard",
                description: "Use one workspace to reach common HR records and activities."
            }
        ]
    },
    {
        name: "Inventory Management Solution",
        category: "Inventory Solution",
        icon: "bi-box-seam",
        featured: true,
        impact: "Track stock, purchases, sales and low inventory alerts",
        description:
            "A smart inventory system for shops, distributors, warehouses and service businesses to manage stock movement, suppliers, purchases, sales, billing records and inventory reports.",
        suitableFor:
            "Retail shops, wholesalers, warehouses, schools, offices, distributors and small businesses.",
        tags: ["JavaScript", "Firebase", "HTML", "CSS", "Reports"],
        features: [
            {
                title: "Product catalogue",
                description: "Maintain a searchable list of the items your business stocks."
            },
            {
                title: "Stock in and stock out",
                description: "Record incoming and outgoing items to keep available quantities current."
            },
            {
                title: "Supplier management",
                description: "Keep supplier details together for purchasing and reference."
            },
            {
                title: "Purchase records",
                description: "Maintain a history of purchases and link them to your stock records."
            },
            {
                title: "Sales records",
                description: "Record sales and review which items have moved out of stock."
            },
            {
                title: "Low-stock alerts",
                description: "Flag items running low so you can plan replenishment."
            },
            {
                title: "Inventory valuation",
                description: "Review the value represented by the stock on hand."
            },
            {
                title: "Barcode-ready workflow",
                description: "Use item records that can accommodate barcode-based identification."
            },
            {
                title: "Exportable reports",
                description: "Export inventory summaries for sharing or for further analysis."
            }
        ]
    },
    {
        name: "ID Card Solution",
        category: "ID Card Solution",
        icon: "bi-person-badge",
        featured: true,
        impact: "Design, manage and print professional ID cards faster",
        description:
            "A digital ID card solution for schools, colleges, offices and organizations to manage member details, card designs, photo records, bulk generation and print-ready ID card output.",
        suitableFor:
            "Schools, colleges, coaching institutes, offices, NGOs, events, staff teams and membership-based organizations.",
        tags: ["HTML", "CSS", "JavaScript", "Print Layout", "Data Management"],
        features: [
            {
                title: "Student and staff ID cards",
                description: "Create cards for students and staff from their existing profile details."
            },
            {
                title: "Photo and profile records",
                description: "Keep each person?s photograph and card information together."
            },
            {
                title: "Custom card templates",
                description: "Prepare card layouts that match your institution?s branding and information requirements."
            },
            {
                title: "Bulk ID generation",
                description: "Generate cards for a group in one batch instead of assembling them one at a time."
            },
            {
                title: "Print-ready layout",
                description: "Prepare consistent card layouts for printing."
            },
            {
                title: "QR or barcode-ready design",
                description: "Reserve space for a QR code or barcode where your card workflow requires one."
            },
            {
                title: "Search and filters",
                description: "Find card records by searching or narrowing the list with filters."
            },
            {
                title: "Class or department grouping",
                description: "Organize records by class or department before generating a batch."
            },
            {
                title: "Fast reprint workflow",
                description: "Find an existing card record to prepare a replacement without entering the details again."
            }
        ]
    },
    {
        name: "School Mobile App",
        category: "Mobile Applications",
        icon: "bi-phone",
        impact: "Real-time school updates on mobile",
        description:
            "A dedicated mobile application for students, parents, teachers and school administrators with real-time academic and communication features.",
        suitableFor: "Schools that need parent communication, mobile access and real-time updates.",
        tags: ["Android", "Java", "Firebase", "REST API"],
        features: [
            {
                title: "Student profile",
                description: "View the student?s profile from a mobile device."
            },
            {
                title: "Attendance records",
                description: "Check recorded attendance without waiting for a printed report."
            },
            {
                title: "Fee information",
                description: "Look up fee information such as recorded payments and outstanding amounts."
            },
            {
                title: "Homework and notices",
                description: "Give families one place to check assigned work and school notices."
            },
            {
                title: "Examination results",
                description: "View published exam results through the app."
            },
            {
                title: "Push notifications",
                description: "Receive alerts when the school shares important updates."
            },
            {
                title: "Parent communication",
                description: "Help schools keep parents informed about academic and administrative updates."
            },
            {
                title: "Secure login",
                description: "Require users to sign in before viewing their account information."
            }
        ]
    },
    {
        name: "Fee Management System",
        category: "School Management",
        icon: "bi-receipt",
        impact: "Fast fee collection with clear dues reports",
        description:
            "A secure fee collection and accounting system for managing student fees, discounts, dues, receipts, reports and financial records.",
        suitableFor: "Schools, colleges, coaching institutes and education finance offices.",
        tags: ["JavaScript", "Firebase", "HTML", "CSS"],
        features: [
            {
                title: "Fee structure management",
                description: "Define which fees apply before recording payments against them."
            },
            {
                title: "Online and offline collection",
                description: "Record payments received through online and offline collection channels."
            },
            {
                title: "Automatic receipt generation",
                description: "Generate a receipt from the payment record for acknowledgement."
            },
            {
                title: "Discount management",
                description: "Account for fee concessions and review the resulting amount due."
            },
            {
                title: "Pending dues tracking",
                description: "Identify outstanding balances and decide which accounts to follow up on."
            },
            {
                title: "Daily collection report",
                description: "Review the total recorded collection for a selected day."
            },
            {
                title: "Accounting reports",
                description: "Prepare summaries for reviewing fee activity and reconciling accounts."
            },
            {
                title: "Student ledger",
                description: "Review charges, payments, and balances for an individual student in one place."
            }
        ]
    },
    {
        name: "Attendance Management System",
        category: "Automation Tools",
        icon: "bi-calendar2-check",
        impact: "Daily attendance and reports without manual registers",
        description:
            "An attendance solution for schools, offices and organizations with real-time records and detailed reports.",
        suitableFor: "Schools, offices, NGOs, teams and field organizations.",
        tags: ["JavaScript", "Firebase", "Cloud Database"],
        features: [
            {
                title: "Daily attendance",
                description: "Record who attended on each working or school day."
            },
            {
                title: "Student and staff attendance",
                description: "Maintain attendance for both students and employees where applicable."
            },
            {
                title: "Monthly reports",
                description: "Review a month?s attendance without tallying each daily register."
            },
            {
                title: "Late arrival records",
                description: "Identify and review entries marked as late arrivals."
            },
            {
                title: "Absence tracking",
                description: "Find absence records and review patterns over time."
            },
            {
                title: "Dashboard statistics",
                description: "See attendance totals and trends from the dashboard."
            },
            {
                title: "Export reports",
                description: "Export attendance records for sharing or analysis outside the system."
            }
        ]
    },
    {
        name: "Business Management System",
        category: "Business Management",
        icon: "bi-briefcase",
        impact: "Customers, sales, expenses and team work in one place",
        description:
            "A customizable business management solution for handling customers, employees, sales, expenses, payments and reports.",
        suitableFor: "Small businesses, service providers, agencies, shops and growing teams.",
        tags: ["JavaScript", "Firebase", "HTML", "CSS"],
        features: [
            {
                title: "Customer management",
                description: "Keep customer information together for sales and follow-up."
            },
            {
                title: "Employee management",
                description: "Maintain employee records for day-to-day administration."
            },
            {
                title: "Sales tracking",
                description: "Record sales and review activity across a selected period."
            },
            {
                title: "Expense tracking",
                description: "Track business costs alongside sales for a clearer financial picture."
            },
            {
                title: "Payment records",
                description: "Keep a history of payments for reconciliation and reference."
            },
            {
                title: "Reports",
                description: "Prepare summaries of sales, expenses, and other business activity."
            },
            {
                title: "Dashboard analytics",
                description: "Review key operating figures from a single dashboard."
            },
            {
                title: "User roles",
                description: "Assign users access based on their responsibilities."
            }
        ]
    },
    {
        name: "Portfolio and Business Website",
        category: "Websites",
        icon: "bi-window-stack",
        impact: "Modern online presence built for trust and enquiries",
        description:
            "Modern responsive websites for businesses, schools, institutes, professionals and organizations.",
        suitableFor: "Brands, founders, schools, institutes, professionals and local businesses.",
        tags: ["HTML", "CSS", "JavaScript", "SEO"],
        features: [
            {
                title: "Responsive design",
                description: "Adapt the same site to different screen widths."
            },
            {
                title: "SEO optimization",
                description: "Structure pages so search engines can understand their content and discover relevant pages."
            },
            {
                title: "Contact forms",
                description: "Let visitors send an enquiry directly from the website."
            },
            {
                title: "Social integration",
                description: "Give visitors direct access to your official social profiles."
            },
            {
                title: "Service pages",
                description: "Explain each service on a dedicated page so visitors can find the right offering."
            },
            {
                title: "Project showcase",
                description: "Show examples of your work with context for prospective customers."
            },
            {
                title: "Fast performance",
                description: "Keep pages lightweight so core content loads quickly."
            },
            {
                title: "Mobile-friendly layout",
                description: "Make links, text, and controls comfortable to read and use on phones."
            }
        ]
    },
    {
        name: "Admission Enquiry System",
        category: "Automation Tools",
        icon: "bi-person-lines-fill",
        impact: "Capture leads and never miss follow-ups",
        description:
            "A digital admission enquiry management system that records leads, follow-ups, student details and admission status.",
        suitableFor: "Schools, colleges, institutes and coaching admission teams.",
        tags: ["JavaScript", "Google Apps Script", "Google Sheets"],
        features: [
            {
                title: "Enquiry registration",
                description: "Capture each student enquiry with contact details and the programme of interest."
            },
            {
                title: "Lead source tracking",
                description: "Record where an enquiry came from to understand which channels produce leads."
            },
            {
                title: "Follow-up reminders",
                description: "Keep upcoming follow-ups visible so staff know whom to contact next."
            },
            {
                title: "Admission status",
                description: "See where each enquiry stands in the admission process."
            },
            {
                title: "Contact history",
                description: "Review earlier conversations before contacting a family again."
            },
            {
                title: "Reports",
                description: "Summarize enquiry volumes and admission activity for review."
            },
            {
                title: "Search and filters",
                description: "Find relevant enquiries by searching or filtering the list."
            },
            {
                title: "Google Sheets integration",
                description: "Use Google Sheets with the enquiry workflow to review and organize recorded information."
            }
        ]
    },
    {
        name: "Custom Software Development",
        category: "Custom Software",
        icon: "bi-code-square",
        impact: "Build exactly around your workflow",
        description:
            "Customized software development services designed according to specific organizational and operational requirements.",
        suitableFor:
            "Organizations with specific workflows, reporting needs or automation requirements.",
        tags: ["JavaScript", "Firebase", "APIs", "Cloud Services"],
        features: [
            {
                title: "Requirement analysis",
                description: "Document the existing process, its pain points, and what the software needs to support."
            },
            {
                title: "Custom dashboard",
                description: "Design a dashboard around the team's most frequent tasks and useful metrics."
            },
            {
                title: "Workflow automation",
                description: "Reduce repeat data entry and manual handoffs in agreed workflows."
            },
            {
                title: "Role management",
                description: "Define responsibilities and give each role the access it needs."
            },
            {
                title: "Database integration",
                description: "Connect the application to the data it needs to store or retrieve."
            },
            {
                title: "Reporting system",
                description: "Prepare reports around the decisions the team needs to make."
            },
            {
                title: "API integration",
                description: "Connect supported external services when the workflow calls for shared data or actions."
            },
            {
                title: "Technical support",
                description: "Get help diagnosing issues and maintaining the delivered solution."
            }
        ]
    }
];

const CATEGORIES = [
    "All Projects",
    "School Management",
    "HR Management",
    "Inventory Solution",
    "ID Card Solution",
    "Business Management",
    "Websites",
    "Mobile Applications",
    "Automation Tools",
    "Custom Software"
];
const grid = document.getElementById("projectGrid");
const filters = document.getElementById("categoryFilters");
const workspace = grid.closest(".catalogue-workspace");
const filterPanel = filters.closest(".filter-shell");
let currentCategory = "All Projects";
let searchQuery = "";
const searchInput = document.getElementById("projectSearch");

function escapeHtml(value) {
    return String(value).replace(
        /[&<>"']/g,
        (char) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[char]
    );
}

function projectBookUrl(name) {
    return `book-demo.html?project=${encodeURIComponent(name)}`;
}

function renderFilters() {
    filters.innerHTML = CATEGORIES.map(
        (category) => `
        <button class="filter-btn${category === currentCategory ? " active" : ""}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${category === currentCategory}">
            ${escapeHtml(category)}
        </button>
    `
    ).join("");
}

function renderProjects() {
    workspace.classList.remove("catalogue-detail-view");
    filterPanel.hidden = false;
    const items =
        currentCategory === "All Projects"
            ? CATALOGUE_PROJECTS
            : CATALOGUE_PROJECTS.filter((project) => project.category === currentCategory);

    const visibleProjects = items.filter((project) =>
        [project.name, project.description, ...project.features.map((feature) => feature.title), ...project.tags]
            .join(" ")
            .toLowerCase()
            .includes(searchQuery)
    );
    if (!visibleProjects.length) {
        grid.innerHTML =
            '<div class="empty-projects"><i class="bi bi-search" aria-hidden="true"></i><h2>No matching solutions</h2><p>Try a different search or choose another category.</p><button class="btn-small btn-outline" id="resetProjects" type="button">Reset</button></div>';
        return;
    }
    grid.innerHTML = visibleProjects
        .map(
            (project) => `
        <article class="project-card${project.featured ? " featured-project" : ""}">
            <div class="project-image" aria-hidden="true">
                <i class="bi ${escapeHtml(project.icon)}"></i>
            </div>
            <div class="project-body">
                <div class="project-meta">
                    <span class="category-pill">${escapeHtml(project.category)}</span>
                </div>
                <h2>${escapeHtml(project.name)}</h2>
                <div class="impact-line">${escapeHtml(project.impact || "Built for practical daily operations")}</div>
                <div class="project-actions">
                    <button class="btn-small btn-outline" type="button" data-project="${CATALOGUE_PROJECTS.indexOf(project)}">
                        Details<span class="sr-only"> for ${escapeHtml(project.name)}</span>
                    </button>
                    <a class="btn-small btn-accent" href="${projectBookUrl(project.name)}">Book</a>
                </div>
            </div>
        </article>
    `
        )
        .join("");
}

function showProject(project) {
    workspace.classList.add("catalogue-detail-view");
    filterPanel.hidden = true;
    grid.innerHTML = `
        <article class="catalogue-project-detail" aria-labelledby="projectDetailTitle">
            <button class="btn-small btn-outline catalogue-back" type="button" data-back-to-projects="${CATALOGUE_PROJECTS.indexOf(project)}">
                <i class="bi bi-arrow-left" aria-hidden="true"></i> Back to solutions
            </button>
            <div class="catalogue-detail-intro">
                <div>
                    <span class="category-pill">${escapeHtml(project.category)}</span>
                    <h2 id="projectDetailTitle" tabindex="-1">${escapeHtml(project.name)}</h2>
                    <p class="catalogue-detail-impact">${escapeHtml(project.impact)}</p>
                    <p>${escapeHtml(project.description)}</p>
                </div>
                <div class="catalogue-detail-audience">
                    <h3>Suitable for</h3>
                    <p>${escapeHtml(project.suitableFor)}</p>
                    <div class="catalogue-detail-actions">
                        ${project.website ? `<a class="btn-small btn-outline" href="${escapeHtml(project.website)}">Explore product</a>` : ""}
                        <a class="btn-small btn-accent" href="${projectBookUrl(project.name)}">Book a demo</a>
                    </div>
                </div>
            </div>
            <section class="catalogue-detail-features" aria-labelledby="projectFeaturesTitle">
                <h3 id="projectFeaturesTitle">Features</h3>
                <ul>
                    ${project.features.map((feature) => `
                        <li>
                            <h4>${escapeHtml(feature.title)}</h4>
                            <p>${escapeHtml(feature.description)}</p>
                        </li>
                    `).join("")}
                </ul>
            </section>
        </article>
    `;
    grid.querySelector("#projectDetailTitle").focus({ preventScroll: true });
    workspace.scrollIntoView({ block: "start" });
}

filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    currentCategory = button.dataset.category;
    renderFilters();
    renderProjects();
});

grid.addEventListener("click", (event) => {
    const detailsButton = event.target.closest("[data-project]");
    if (detailsButton) {
        showProject(CATALOGUE_PROJECTS[Number(detailsButton.dataset.project)]);
        return;
    }
    const backButton = event.target.closest("[data-back-to-projects]");
    if (backButton) {
        const projectIndex = backButton.dataset.backToProjects;
        renderProjects();
        const returnTarget = grid.querySelector(`[data-project="${projectIndex}"]`) || searchInput;
        returnTarget.focus();
        return;
    }
    if (!event.target.closest("#resetProjects")) return;
    searchQuery = "";
    searchInput.value = "";
    currentCategory = "All Projects";
    renderFilters();
    renderProjects();
    searchInput.focus();
});

searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderProjects();
});

const params = new URLSearchParams(window.location.search);
const categoryParam = params.get("category");
const projectParam = params.get("project");
const linkedProject = CATALOGUE_PROJECTS.find(
    (project) => project.name.toLowerCase() === projectParam?.toLowerCase()
);
if (categoryParam && CATEGORIES.includes(categoryParam)) {
    currentCategory = categoryParam;
}

renderFilters();
if (linkedProject) {
    showProject(linkedProject);
} else {
    renderProjects();
}
