import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "api/kegow-business-api-docs-v-2-copy",
    },
    {
      type: "category",
      label: "Business",
      link: {
        type: "doc",
        id: "api/business",
      },
      items: [
        {
          type: "doc",
          id: "api/get-business-details",
          label: "Get Business Details",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "wallets v2",
      link: {
        type: "doc",
        id: "api/wallets-v-2",
      },
      items: [
        {
          type: "doc",
          id: "api/validate-phone-request-otp",
          label: "validate-phone(request OTP)",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/validate-phone-verify-otp",
          label: "validate-phone(verify-otp)",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/get-wallets",
          label: "get-wallets",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/create-wallet",
          label: "create wallet",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/wallet-balance",
          label: "wallet balance",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/wallet-transactions",
          label: "wallet transactions",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/tier-upgrade-tier-1-tier-2",
          label: "tier-upgrade (tier 1 -> tier 2)",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Phone number verification",
      link: {
        type: "doc",
        id: "api/phone-number-verification",
      },
      items: [
        {
          type: "doc",
          id: "api/validate-phone-request-otp",
          label: "validate-phone(request OTP)",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/validate-phone-verify-otp",
          label: "validate-phone(verify-otp)",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "kyc",
      link: {
        type: "doc",
        id: "api/kyc",
      },
      items: [
        {
          type: "doc",
          id: "api/verify-nin",
          label: "verify-nin",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
