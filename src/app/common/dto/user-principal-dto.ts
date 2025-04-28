export class UserPrincipalDto {
    id: Number;
    email: String;
    expiresDate: Date;
    firstName: String;
    lastName: String;
    phoneNumber: String;
    gender: String;
    employeeNumber: String;
    otp: String;
    otpTime: Date;
    verificationCodeRequired: boolean;
    username: String;
    serviceName: String;
    permissions: String[];
    roles: String[];
    enabled: boolean;
    accountNonExpired: boolean;
    accountNonLocked: boolean;
    credentialsNonExpired: boolean;
}
