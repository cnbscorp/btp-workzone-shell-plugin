terraform {
  required_providers {
    btp = {
      source  = "SAP/btp"
      version = "1.18.1"
    }
  }
}


resource "btp_subaccount_subscription" "ias" {
  subaccount_id = var.subaccount_id
  app_name      = "sap-identity-services-onboarding"
  plan_name     = "default"
}

resource "btp_subaccount_trust_configuration" "trust" {
  subaccount_id     = var.subaccount_id
  identity_provider = replace(replace(btp_subaccount_subscription.ias.subscription_url, "https://", ""), "/admin", "")
  name              = "trust"
  description       = "trust with ias"
  origin            = replace(replace(btp_subaccount_subscription.ias.subscription_url, "https://", ""), ".trial-accounts.ondemand.com/admin", "")
  depends_on        = [btp_subaccount_subscription.ias]
}

resource "btp_subaccount_subscription" "workzone" {
  subaccount_id = var.subaccount_id
  app_name      = "SAPLaunchpad"
  plan_name     = "standard"
  depends_on    = [btp_subaccount_trust_configuration.trust]
}


resource "btp_subaccount_role_collection_assignment" "jd" {
  subaccount_id        = var.subaccount_id
  role_collection_name = "Launchpad_Admin"
  user_name            = var.username
  origin               = btp_subaccount_trust_configuration.trust.origin
  depends_on           = [btp_subaccount_subscription.workzone]
}

