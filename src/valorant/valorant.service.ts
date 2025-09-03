import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface ValorantSkin {
  uuid: string;
  displayName: string;
  displayIcon: string;
  contentTierUuid: string;
}

export interface ValorantStoreItem {
  uuid: string;
  name: string;
  type: string;
  price: number;
  imageUrl: string;
}

@Injectable()
export class ValorantService {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>('VALORANT_API_BASE_URL');
  }

  async getSkins(): Promise<ValorantSkin[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/weapons/skins`),
      );
      return response.data.data;
    } catch (error) {
      console.error('Error fetching skins:', error);
      return [];
    }
  }

  async getSkinByName(name: string): Promise<ValorantSkin | null> {
    try {
      const skins = await this.getSkins();
      return (
        skins.find((skin) =>
          skin.displayName.toLowerCase().includes(name.toLowerCase()),
        ) || null
      );
    } catch (error) {
      console.error('Error fetching skin by name:', error);
      return null;
    }
  }

  async getStoreItems(): Promise<ValorantStoreItem[]> {
    try {
      const mockStoreItems: ValorantStoreItem[] = [
        {
          uuid: '1',
          name: 'Prime Vandal',
          type: 'Rifle',
          price: 1775,
          imageUrl: 'https://example.com/prime-vandal.png',
        },
        {
          uuid: '2',
          name: 'Reaver Vandal',
          type: 'Rifle',
          price: 1775,
          imageUrl: 'https://example.com/reaver-vandal.png',
        },
        {
          uuid: '3',
          name: 'Glitchpop Phantom',
          type: 'Rifle',
          price: 1775,
          imageUrl: 'https://example.com/glitchpop-phantom.png',
        },
        {
          uuid: '4',
          name: 'Ion Sheriff',
          type: 'Pistol',
          price: 1775,
          imageUrl: 'https://example.com/ion-sheriff.png',
        },
      ];

      return mockStoreItems;
    } catch (error) {
      console.error('Error fetching store items:', error);
      return [];
    }
  }
}
