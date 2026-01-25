import {User} from '@app/core/models/user.interface';


export type VehicleStatus = 'FOR_SALE' | 'SOLD' | 'DELETED' | 'DRAFT'

export type TransmissionType = 'AUTOMATIC' | 'MANUAL' | 'CVT'
export type FuelType = 'PETROL' | 'DIESEL' | 'ELECTRIC' | 'HYBRID' | 'OTHER'
export type BodyStyleType = 'SEDAN' | 'SUV' | 'COUPE' | 'HATCHBACK' | 'MPV' | 'OTHER'
export type DriveTrainType = 'FWD' | 'RWD' | '4WD' | 'AWD' | 'OTHER'

export interface IVehicleImage {
  public_id: string
  url: string
  width: number
  height: number
  storageType: 'CLOUDINARY' | 'LOCAL'
  localPath?: string
}

export interface IVehicleMake {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface IVehicleModel {
  id: string;
  name: string;
  slug: string;
  makeId: string;
  createdAt: string;
  updatedAt: string;
}

export interface IVehicle {
  id: string
  title: string
  slug: string
  description: string
  images: IVehicleImage[]
  price: number
  makeId: string
  modelId: string
  make?: IVehicleMake
  model?: IVehicleModel
  color?: string
  transmission: TransmissionType
  fuelType: FuelType
  engineCapacity?: number
  doors?: number
  seats?: number
  bodyStyle?: BodyStyleType
  driveTrain?: DriveTrainType
  fuelConsumption?: number
  engine?: string
  year: number
  mileage: number
  location: string
  status: VehicleStatus
  featured: boolean
  vin?: string
  postedBy: string
  owner?: Partial<User>
  createdAt: string
  updatedAt: string
  categoryId: string | null
}
