
import { apiFetch } from './apiClient'
import { ApiResponseError } from '../helpers/ErrorHelper'
import type { PaginatedResponse } from '../types/PaginatedResponse'

export type TriviaQuestion = {
  id: number
  question: string
  answerA: string
  answerB: string
  answerC: string
  answerD: string
  correctAnswer: string
}

export type CreateTriviaQuestionRequest = {
  question: string
  answerA: string
  answerB: string
  answerC: string
  answerD: string
  correctAnswer: string
}

export type CreateQuestionRequest = {
  challengeId: number
  question: CreateTriviaQuestionRequest
}

// Lightweight challenge data used by the public list.
export type TriviaChallengeListItem = {
  id: number
  title: string
  description: string
}

// Full challenge data used by admin and detail pages.
export type TriviaChallenge = {
  id: number
  title: string
  description: string
  active: boolean
  questions: TriviaQuestion[]
}

export type CreateTriviaChallengeRequest = {
  title: string
  description: string
}

export type UpdateTriviaChallengeRequest = {
  title: string
  description: string
  active: boolean
}

export async function createTriviaQuestionForChallenge(
  challengeId: number,
  question: CreateTriviaQuestionRequest
): Promise<TriviaQuestion | null> {
  const requestBody: CreateQuestionRequest = {
    challengeId,
    question,
  }

  try {
    const response = await apiFetch('resources/trivia/question', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      return null
    }

    return (await response.json()) as TriviaQuestion
  } catch {
    return null
  }
}

export async function updateTriviaQuestion(
  questionId: number,
  question: CreateTriviaQuestionRequest
): Promise<TriviaQuestion | null> {
  try {
    const response = await apiFetch(
      `resources/trivia/question/${questionId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(question),
      }
    )

    if (!response.ok) {
      return null
    }

    return (await response.json()) as TriviaQuestion
  } catch {
    return null
  }
}

export async function deleteTriviaQuestion(
  questionId: number
): Promise<boolean> {
  try {
    const response = await apiFetch(
      `resources/trivia/question/${questionId}`,
      {
        method: 'DELETE',
      }
    )

    return response.ok
  } catch {
    return false
  }
}

// Public list: returns active challenges with pagination.
export async function getTriviaChallenges(): Promise<
  PaginatedResponse<TriviaChallengeListItem> | null
> {
  try {
    const response = await apiFetch('resources/trivia/challenges')

    if (!response.ok) {
      return null
    }

    return (await response.json()) as PaginatedResponse<TriviaChallengeListItem>
  } catch {
    return null
  }
}

// Public list: returns active challenges with pagination.
export async function getPaginatedTriviaChallenges(
  page: number,
  pageSize: number,
  signal?: AbortSignal,
  searchText?: string
): Promise<PaginatedResponse<TriviaChallengeListItem> | null> {
  try {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) })
    if (searchText) {
      params.set('searchText', searchText)
    }

    const response = await apiFetch(
      `resources/trivia/challenges?${params}`,
      {
        signal,
      }
    )

    if (!response.ok) {
      return null
    }

    return (await response.json()) as PaginatedResponse<TriviaChallengeListItem>
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }

    return null
  }
}

// Admin list: returns active and inactive challenges with full data and pagination.
export async function getAllTriviaChallenges(
  page: number,
  pageSize: number,
  signal?: AbortSignal,
  searchText?: string
): Promise<PaginatedResponse<TriviaChallenge> | null> {
  try {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) })
    if (searchText) {
      params.set('searchText', searchText)
    }

    const response = await apiFetch(
      `resources/trivia/challenges/all?${params}`,
      {
        signal,
      }
    )

    if (!response.ok) {
      return null
    }

    return (await response.json()) as PaginatedResponse<TriviaChallenge>
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }

    return null
  }
}

export async function getTriviaChallengeById(
  challengeId: number
): Promise<TriviaChallenge> {
  const response = await apiFetch(
    `resources/trivia/challenges/${challengeId}`
  )

  if (!response.ok) {
    throw new ApiResponseError(
      response.status,
      `Failed to load challenge details (${response.status})`
    )
  }

  return (await response.json()) as TriviaChallenge
}

export async function createTriviaChallenge(
  challenge: CreateTriviaChallengeRequest
): Promise<TriviaChallenge | null> {
  try {
    const response = await apiFetch('resources/trivia/challenges', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(challenge),
    })

    if (!response.ok) {
      return null
    }

    return (await response.json()) as TriviaChallenge
  } catch {
    return null
  }
}

export async function updateTriviaChallenge(
  challengeId: number,
  challenge: UpdateTriviaChallengeRequest
): Promise<TriviaChallenge | null> {
  try {
    const response = await apiFetch(
      `resources/trivia/challenges/${challengeId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(challenge),
      }
    )

    if (!response.ok) {
      return null
    }

    return (await response.json()) as TriviaChallenge
  } catch {
    return null
  }
}

export async function deleteTriviaChallenge(
  challengeId: number
): Promise<boolean> {
  try {
    const response = await apiFetch(
      `resources/trivia/challenges/${challengeId}`,
      {
        method: 'DELETE',
      }
    )

    return response.ok
  } catch {
    return false
  }
}
