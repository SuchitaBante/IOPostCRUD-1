export interface Ipost{
    serviceId: string;
    serviceName: string;
    price: number;
}
export interface Ires<T>{
    msg: string;
    data:Ipost
}