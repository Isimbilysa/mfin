import { BeneficiaryDto } from "../dto/beneficiary-dto";

export class BeneficiaryStringfyUtil {
    public stringify(beneficial: BeneficiaryDto): string {
        const values = Object.values(beneficial).filter(value => value !== null && value !== '');
        return values.join(', ') + ';';
    }

    public toListObject(stringifiedData: String): BeneficiaryDto[] {
        const beneficiaries: BeneficiaryDto[] = [];
        
        const beneficiaryStrings = stringifiedData.split(';');
        
        for (const beneficiaryString of beneficiaryStrings) {
            if (beneficiaryString.trim() !== '') { 
                const properties = beneficiaryString.split(',');
                
                if (properties.length === 5) {
                    const beneficiary = new BeneficiaryDto();
                    [beneficiary.beneficiaryName, 
                    //  beneficiary.beneficiaryNID, 
                    //  beneficiary.dependentName, 
                    //  beneficiary.bankOwnerNames,
                     beneficiary.phoneNumber] = properties.map(prop => prop.trim());
                    
                    beneficiaries.push(beneficiary);
                }
            }
        }
        
        return beneficiaries;
    }
}
