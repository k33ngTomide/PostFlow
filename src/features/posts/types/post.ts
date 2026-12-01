export interface Post {
  id: number
  userId: number
  title: string
  body: string
  /** Set on posts created in this session. The API does not persist them. */
  isLocal?: boolean
}

export interface CreatePostInput {
  title: string
  body: string
  userId: number
}
