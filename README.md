# SAP BTP Workzone Shell Plugin 

## Deploy resources via Terraform

* Navigate into the terraform repo ```cd btp-terraform-setup```
* Initialize the terraform repo ```terraform init```
* Create a ```tfvars.json``` file and fill in your details 
```
{
    "username": "<Your_Username>",
    "password" : "<Your_Password>",
    "globalaccount" : "<Your_Globalaccount_id",
    "subaccount_id" : ""<Your_Subaccount_id>""
}
```
* Deploy the module
```
terraform apply --var-file=tfvars.json 
```


## Deploy the shell plugin to SAP BTP

To follow this blog post you need to complete the following prerequestites

* Navigate to the root folder of this repo ```cd tutorial-workzone-shell-plugin```
* Install dependencies 
```
npm install
```
* Build the project
```
mbt build
```
* Log in to Cloud Foundry 
```
cf login --sso
```
* deploy the app
```
cf deploy ./mta_archives/mrtshellplugin_0.0.1.mtar  
```