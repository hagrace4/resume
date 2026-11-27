import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Harry Grace",
  initials: "HG",
  location: "West Des Moines, IA",
  locationLink: "https://www.google.com/maps/place/West+Des+Moines,+IA",
  about:
    "DevOps engineer building AWS infrastructure, CI/CD and the automation that makes delivery repeatable.",
  summary: (
    <>
      Three-plus years of AWS and Linux infrastructure work, from internship
      through DevOps Engineer II. I build internal platform capabilities:
      self-service provisioning, reusable CI/CD templates, and infrastructure
      automation in CloudFormation, OpenTofu, Ansible, and GitLab CI as a shared
      delivery path across teams.
    </>
  ),
  avatarUrl: "https://harrygrace.me/images/avatar.jpg",
  personalWebsiteUrl: "https://harrygrace.me",
  contact: {
    email: "hagrace4@proton.me",
    tel: "+18184815722",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/hagrace4",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/hagrace4",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "California State University - Northridge",
      degree: "BS in Computer Information Technology",
      start: "2020",
      end: "2024",
    },
    {
      school: "California Lutheran University",
      degree: "Bioengineering",
      start: "2008",
      end: "2011",
    },
  ],
  work: [
    {
      company: "Businessolver",
      link: "https://www.businessolver.com/",
      badges: ["Remote", "AWS", "CloudFormation", "Ansible", "GitLab", "Linux"],
      title: "DevOps Engineer II",
      start: "Apr 2025",
      end: null,
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>
              Replaced manual cron edits with an automated scheduling deployment
              path in Python and Bash on Ansible Automation Platform:
              centralized review, deployment, and drift detection from GitLab
              review to CodeCommit source, plan/apply, and readback reports; 50
              passing tests and a validated pipeline before operator handoff
            </li>
            <li>
              Standardized sender-domain onboarding as a three-stage workflow in
              Ansible Tower covering shared, company-owned, and client-owned
              domains: provisioning, legacy DKIM preparation, and DNS
              publish/validate, with 65 unit tests, offline failure-mode
              scenarios, checkpointed recovery, and activation kept separate
              from preparation
            </li>
            <li>
              Ran the UA2 SQS load-test analysis across 60 application servers,
              12 batch servers, one file server, and RDS; read-only CloudWatch
              collection and tier-by-tier comparison identified RDS as the
              constrained tier, with peak CPU moving from 99.55% to 86.03% and
              run duration from 15 to 11 minutes alongside application fixes
            </li>
            <li>
              Modeled AWS spend for 16 environments across three architecture
              scenarios and two pricing tiers, identifying roughly $6,220 per
              year in modeled reserved-pricing opportunity and documenting
              instance-replacement billing distortions in Cost Explorer
            </li>
            <li>
              Audited patch lifecycle automation across four Ansible Tower
              instances and approximately 449 servers, recording nine gaps in
              schedule coverage, boot-kernel handling, and playbook logic, then
              converted the findings into runbooks and preflight checks
            </li>
            <li>
              Built Codex and Factory Droid skills plus MCP-based read-only
              tooling for Jira, GitLab, AWS, and Ansible Tower with enforced
              guardrails: pinned hosts, scoped credential profiles, validated
              writes, and readback verification
            </li>
            <li>
              Implemented a public GitLab CI/CD OIDC issuer so Azure workload
              identity could federate without exposing the private GitLab
              UI/API: only discovery metadata and JWKS published, served through
              CloudFront and WAF in front of private S3 with origin access
              control, and synchronized by a systemd timer using the host's
              instance role
            </li>
            <li>
              Part of the team that led the application server migration from
              Resin to Tomcat, moving the Java application tier onto Tomcat
              across deployment, configuration, and validation steps through
              cutover
            </li>
          </ul>
        </>
      ),
    },
    {
      company: "Businessolver",
      link: "https://www.businessolver.com/",
      badges: ["Remote", "AWS", "CloudFormation", "Ansible", "GitLab", "Linux"],
      title: "DevOps Engineer I",
      start: "Mar 2024",
      end: "Apr 2025",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>
              Led AWS environment provisioning as a self-service IaC platform:
              modular CloudFormation (VPC, subnets, routing, security groups,
              EC2/RDS), parameterized stacks and change sets; integrated Ansible
              for post-provision bootstrapping
            </li>
            <li>
              Linux systems engineering & operations: standardized Amazon
              Linux/OL8 baselines with Ansible; managed systemd services,
              SELinux, firewalld policy, and OS patch cycles; implemented
              role-based access control (RBAC) for users, sudo, and SSH keys,
              plus logrotate/auditd and kernel/network tuning for production
              reliability
            </li>
            <li>
              Owned GitLab and org-wide CI/CD as a shared delivery platform:
              administered runners, optimized pipelines (caching, artifacts,
              parallelization), enforced protected branches and merge checks,
              and created reusable templates that standardized build/test/deploy
              across teams; improved reliability and delivery speed
            </li>
            <li>
              Provided 24/7 on-call support for production deployments and
              incident response; monitored system health, troubleshot critical
              issues, and coordinated emergency patches to maintain 99.9%
              application uptime and minimize business impact
            </li>
            <li>
              Administered Java web application deployments across multi-tier
              environments; managed application server configurations, JVM
              tuning, database connections, and coordinated blue-green
              deployments to ensure zero-downtime releases
            </li>
            <li>
              Architected and implemented CI/CD pipelines for microservices and
              security engineering initiatives; integrated automated security
              scanning (SAST/DAST), container vulnerability assessments, and
              compliance checks into deployment workflows, reducing security
              remediation time by 60%
            </li>
          </ul>
        </>
      ),
    },
    {
      company: "Businessolver",
      link: "https://www.businessolver.com/",
      badges: ["Remote", "AWS", "Ansible", "Splunk", "Route53"],
      title: "DevOps Intern",
      start: "Jun 2023",
      end: "Mar 2024",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>
              Developed Ansible plays to automate DKIM creation for a mail
              server and configured DNS records on AWS Route53, enhancing email
              security and streamlining domain management processes
            </li>
            <li>
              Improved a critical database server script to ensure automatic
              restart upon server reboot. Integrated Splunk for real-time
              alerting, significantly enhancing system reliability and reducing
              downtime in case of tunnel failures
            </li>
            <li>
              Updated and managed SSL certificates on internal servers, ensuring
              secure and encrypted communication, and maintaining compliance
              with security standards
            </li>
            <li>
              Shadowed experienced DevOps Engineers, gaining insights into
              advanced system administration, automation strategies, and best
              practices in a real-world technology environment
            </li>
          </ul>
        </>
      ),
    },
  ],
  skills: [
    "Python",
    "Bash",
    "Go",
    "Infrastructure as Code (IaC)",
    "AWS CloudFormation",
    "OpenTofu / Terraform",
    "Ansible",
    "Ansible Tower/AAP",
    "Configuration Management",
    "CI/CD Pipelines",
    "Kubernetes (K3s)",
    "Docker",
    "AWS",
    "Route53",
    "ACM",
    "EC2",
    "RDS",
    "VPC",
    "S3",
    "SQS",
    "CloudWatch",
    "Observability",
    "Incident Response",
    "SSM",
    "KMS",
    "Akamai",
    "Tomcat",
    "Java",
    "systemd",
    "Oracle Linux",
    "pgadmin",
    "Git",
    "GitLab",
    "GitLab CI/CD",
    "RBAC",
    "SSL/TLS",
    "DNS",
    "Postfix",
    "OpenDKIM",
    "DKIM/DMARC/SPF",
    "Splunk",
    "Grafana",
    "Nagios",
    "Checkmk",
    "MCP",
    "Codex",
    "Factory Droid",
    "Linux",
  ],
  certifications: [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "Dec 2022",
      status: "active",
    },
    {
      title: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "In Progress",
      status: "in-progress",
    },
    {
      title: "Certified Cloud Native Platform Engineering Associate (CNPA)",
      issuer: "Cloud Native Computing Foundation",
      date: "Jan 2026",
      status: "active",
    },
    {
      title: "Amateur Radio License — Technician Class",
      issuer: "FCC • KO6MYG",
      date: "Active",
      status: "active",
    },
  ],
  projects: [
    {
      title: "hype-orders: Hyperliquid Order-Book & Liquidation Panel",
      techStack: [
        "Python",
        "WebSockets",
        "SQLite",
        "Docker Compose",
        "JavaScript",
        "GitHub Actions",
      ],
      description:
        "Built a self-hosted, read-only market-data panel for Hyperliquid perpetuals. A Python collector rebuilds order books from the websocket diff feed, re-subscribed every 30 s and spot-checked against REST at the same block time, detects order-book walls and liquidation levels, and schedules wallet polling as a priority queue inside a 1200-weight/min rate budget. Read-only HTTP API with freshness-aware health checks; 146 unit tests on replayed live-feed fixtures, CI on GitHub Actions, shipped as a Docker Compose stack.",
      link: {
        label: "github.com",
        href: "https://github.com/hagrace4/hype-orders",
      },
    },
    {
      title: "ML Pipeline Deployment System",
      techStack: [
        "Python",
        "Kubernetes (K3s)",
        "PyTorch",
        "XGBoost",
        "MLflow",
        "FastAPI",
        "Prometheus",
        "Grafana",
        "GitHub Actions",
      ],
      description:
        "Built an end-to-end MLOps pipeline for a homelab K3s cluster with GPU-accelerated training, model registry/versioning, and FastAPI inference services. Implemented config management, structured logging, Prometheus metrics, and property-based tests; CI/CD runs via GitHub Actions with self-hosted runners.",
      link: {
        label: "github.com",
        href: "https://github.com/hagrace4/ml-pipeline-deployment",
      },
    },
    {
      title: "Talos Kubernetes Cluster on Proxmox",
      techStack: ["OpenTofu", "Talos", "Kubernetes", "Proxmox"],
      description:
        "Provisioned a Talos Kubernetes cluster on Proxmox from declarative OpenTofu: a reusable VM module driven by for_each over control-plane and worker maps, a pinned bpg/proxmox provider, and Talos's real constraints — UEFI/OVMF firmware, host CPU type, guest agent in the install image — encoded in code rather than a runbook.",
      link: {
        label: "github.com",
        href: "https://github.com/hagrace4/homelab-k8s",
      },
    },
    {
      title: "Go Operations-Agent Harness (pre-release)",
      techStack: ["Go", "Fyne", "SQLite", "MCP"],
      description:
        "Built a local pre-release Go operations harness — daemon, Fyne desktop client and headless CLI — with SQLite run history, bounded turns and pause/stop/resume, per-operation approvals bound to target and expiry, source-linked evidence with contradiction handling, and offline backup/restore that invalidates prior approvals. Provider adapters tested against fixtures, with recorded CLI and native smoke checks.",
      link: {
        label: "",
        href: "",
      },
    },

    {
      title: "Automated Resume Deployment with GitHub Actions",
      techStack: [
        "GitHub Actions",
        "Docker",
        "Oracle Cloud",
        "nginx",
        "SSH",
        "CI/CD",
      ],
      description:
        "Built an end-to-end GitHub Actions pipeline that builds, tests, containerizes, and deploys a Next.js app to Oracle Cloud Infrastructure: Docker image builds to GitHub Container Registry, SSH deployment automation, and container lifecycle management with health checks and rollback.",
      link: {
        label: "github.com",
        href: "https://github.com/hagrace4/resume",
      },
    },
    {
      title: "Splunk Cloud Logging & Ingestion Program",
      techStack: ["Splunk", "Universal Forwarders", "GitLab", "OSSEC"],
      description:
        "Deployed and configured Splunk Universal Forwarders across 150+ DevOps-managed servers for consistent ingestion into Splunk Cloud. Built new monitoring inputs for GitLab instances and remediated misconfigured OSSEC setup.",
      link: {
        label: "",
        href: "",
      },
    },
    {
      title: "Containerization Rollout",
      techStack: ["Ansible", "Docker", "JVM", "Configuration Management"],
      description:
        "Authored Ansible roles and plays to deploy containers with parameterized JVM options and environment variables, with environment-specific configuration to eliminate server drift and change controls coordinated per stage.",
      link: {
        label: "",
        href: "",
      },
    },
    {
      title: "AWS Environment Provisioning & Baseline",
      techStack: [
        "AWS CloudFormation",
        "VPC",
        "EC2",
        "RDS",
        "Ansible",
        "Route53",
      ],
      description:
        "Built repeatable dev/stage/prod environments using modular CloudFormation stacks (VPC, subnets, routing, security groups, compute/database layers). Parameterized templates for account/region reuse and authored runbooks enabling self-service provisioning.",
      link: {
        label: "",
        href: "",
      },
    },
    {
      title: "Stalwart Email Server Deployment",
      techStack: ["Stalwart", "Postgres", "Docker", "pgadmin"],
      description:
        "Installed, configured, and implemented a Stalwart email server backed by Postgres. Provisioned and validated database connectivity, tuned core mail services, and verified end-to-end mail flow for a production-ready setup.",
      link: {
        label: "",
        href: "",
      },
    },
  ],
} as const;
