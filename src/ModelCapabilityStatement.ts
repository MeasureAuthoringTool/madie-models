export interface ModelCapabilityStatement {
  model: string;
  modelShortName: string;
  family: string;
  version: string;
  baseFhirVersion?: string;
  primaryPatientProfile?: string;
  profileDocumentationBaseUrl?: string;
  supportsBuilder: boolean;
  supportsDraftCreation: boolean;
  validationMode: string;
  npmPackageId?: string;
  modelInfoPackageId?: string;
  active: boolean;
}
