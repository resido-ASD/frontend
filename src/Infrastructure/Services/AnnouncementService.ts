import type {
    CreateAnnouncementInput,
    ManagerAnnouncement,
    ResidentAnnouncement,
    UpdateAnnouncementInput,
} from '@/Domain/Entities/Announcement'

import type {IAnnouncementService} from '@/Domain/Services/Interface/IAnnouncementService'

import {httpClient} from '@/Infrastructure/Configuration/HttpClient'

import type {
    ApiCreateAnnouncementRequest,
    ApiManagerAnnouncement,
    ApiResidentAnnouncement,
    ApiUpdateAnnouncementRequest,
} from '@/Infrastructure/Interfaces/AnnouncementDto'

export class AnnouncementService implements IAnnouncementService {
    // Manager Endpoints

    async listManaged(): Promise<ManagerAnnouncement[]> {
        const response =
            await httpClient.get<ApiManagerAnnouncement[]>('/announcements/')

        return response.data
    }

    async getManaged(
        announcementId: number
    ): Promise<ManagerAnnouncement> {
        const response =
            await httpClient.get<ApiManagerAnnouncement>(
                `/announcements/${announcementId}/`
            )

        return response.data
    }

    async createAnnouncement(
        data: CreateAnnouncementInput
    ): Promise<ManagerAnnouncement> {
        const payload: ApiCreateAnnouncementRequest = {
            building_id: data.building_id,
            title: data.title,
            content: data.content,
        }

        const response =
            await httpClient.post<ApiManagerAnnouncement>(
                '/announcements/',
                payload
            )

        return response.data
    }

    async updateAnnouncement(
        announcementId: number,
        data: UpdateAnnouncementInput
    ): Promise<ManagerAnnouncement> {
        const payload: ApiUpdateAnnouncementRequest = {}

        if (data.title !== undefined) {
            payload.title = data.title
        }

        if (data.content !== undefined) {
            payload.content = data.content
        }

        const response =
            await httpClient.patch<ApiManagerAnnouncement>(
                `/announcements/${announcementId}/`,
                payload
            )

        return response.data
    }

    async deleteAnnouncement(
        announcementId: number
    ): Promise<void> {
        await httpClient.delete(
            `/announcements/${announcementId}/`
        )
    }

    // Resident Endpoints

    async listFeed(): Promise<ResidentAnnouncement[]> {
        const response =
            await httpClient.get<ApiResidentAnnouncement[]>(
                '/announcements/feed/'
            )

        return response.data
    }

    async getFeedItem(
        announcementId: number
    ): Promise<ResidentAnnouncement> {
        const response =
            await httpClient.get<ApiResidentAnnouncement>(
                `/announcements/feed/${announcementId}/`
            )

        return response.data
    }
}

export const announcementService = new AnnouncementService()