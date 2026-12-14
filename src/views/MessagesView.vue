<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import axios from 'axios'
import { useAuth } from '../composables/useAuth'
import { usePortalI18n } from '../composables/usePortalI18n'
import { useApplicationStore } from '../stores/applicationStore'

interface Thread {
  id: number
  user_id: number
  subject: string
  category: 'omapi' | 'mandataire' | 'system'
  created_at: string
  client_name?: string
  client_email?: string
  last_message: string
  last_message_date: string
  unread_count: number
}

interface ThreadMessage {
  id: number
  thread_id: number
  sender_id: number | null
  sender_name: string
  content: string
  attachment_url?: string | null
  attachment_name?: string | null
  is_read: number
  edited_at?: string | null
  created_at: string
}

const threads = ref<Thread[]>([])
const activeThread = ref<Thread | null>(null)
const threadMessages = ref<ThreadMessage[]>([])
const filter = ref<'all' | 'unread' | 'omapi'>('all')
const replyText = ref('')
const isSending = ref(false)
const sendError = ref('')
const isLoadingThreads = ref(true)
const isLoadingMessages = ref(false)
const detailBodyRef = ref<HTMLElement | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const confirmUnsendId = ref<number | null>(null)
const unsendingId = ref<number | null>(null)
const openMenuMsgId = ref<number | null>(null)
const editingMsgId = ref<number | null>(null)
const editDraft = ref('')
const isSavingEdit = ref(false)

const scrollToBottom = async () => {
  await nextTick()
  if (detailBodyRef.value) {
    detailBodyRef.value.scrollTop = detailBodyRef.value.scrollHeight
  }
}

const { currentUser } = useAuth()
const { lang, t } = usePortalI18n()
const store = useApplicationStore()
let pollTimer: ReturnType<typeof setInterval> | null = null

// New Thread modal state
const showNewThreadModal = ref(false)
const newSubject = ref('')
const newCategory = ref<'omapi' | 'mandataire'>('omapi')
const newContent = ref('')
const isCreatingThread = ref(false)

// Formatting helpers
const formatMessageDate = (dateStr: string) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const now = new Date()

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()

  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear()

  const locale = lang.value === 'en' ? 'en-US' : 'fr-FR'
  const timeStr = date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })

  if (isToday) {
    return `${t('msg.today')}, ${timeStr}`
  } else if (isYesterday) {
    return `${t('msg.yesterday')}, ${timeStr}`
  } else {
    return `${date.toLocaleDateString(locale, { day: 'numeric', month: 'short' })}, ${timeStr}`
  }
}

const getThreadSender = (thread: Thread) => {
  if (currentUser.value?.role === 'admin') {
    return thread.client_name || t('common.unknownClient')
  }
  return thread.category === 'omapi'
    ? t('msg.senderOmapi')
    : thread.category === 'mandataire'
      ? t('msg.senderMandataire')
      : t('msg.senderSystem')
}

const fetchThreads = async (selectFirst = false, silent = false) => {
  try {
    if (!silent) isLoadingThreads.value = true
    const res = await axios.get('http://localhost:3000/api/messages')
    threads.value = res.data
    store.unreadMessagesCount = threads.value.filter((t) => t.unread_count > 0).length
    if (selectFirst && threads.value.length > 0) {
      const hasUnreadForAdmin =
        currentUser.value?.role === 'admin' && threads.value.some((t) => t.unread_count > 0)
      if (!hasUnreadForAdmin) {
        selectThread(threads.value[0])
      }
    } else if (activeThread.value) {
      const updated = threads.value.find((t) => t.id === activeThread.value?.id)
      if (updated) activeThread.value = updated
    }
  } catch (error) {
    console.error('Failed to fetch threads:', error)
  } finally {
    if (!silent) isLoadingThreads.value = false
  }
}

const isImageAttachment = (name?: string | null, url?: string | null) => {
  const target = (name || url || '').toLowerCase()
  return /\.(png|jpe?g|gif|webp|bmp|svg)(\?.*)?$/.test(target)
}

const isPdfAttachment = (name?: string | null, url?: string | null) => {
  const target = (name || url || '').toLowerCase()
  return /\.pdf(\?.*)?$/.test(target)
}

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} o`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`
}

const triggerFileSelect = () => {
  sendError.value = ''
  fileInputRef.value?.click()
}

const handleFileSelect = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  if (file.size > 10 * 1024 * 1024) {
    sendError.value = t('msg.attachTooLarge')
    input.value = ''
    return
  }
  sendError.value = ''
  selectedFile.value = file
}

const clearSelectedFile = () => {
  selectedFile.value = null
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

const selectThread = async (thread: Thread, showLoader = true) => {
  activeThread.value = thread
  sendError.value = ''
  confirmUnsendId.value = null
  openMenuMsgId.value = null
  editingMsgId.value = null
  editDraft.value = ''
  if (showLoader) {
    threadMessages.value = []
    isLoadingMessages.value = true
  }
  try {
    const res = await axios.get(`http://localhost:3000/api/messages/threads/${thread.id}/messages`)
    threadMessages.value = res.data
    // Update local unread status
    thread.unread_count = 0
    store.unreadMessagesCount = threads.value.filter((t) => t.unread_count > 0).length
    await scrollToBottom()
  } catch (error) {
    console.error('Failed to fetch messages:', error)
  } finally {
    isLoadingMessages.value = false
  }
}

const sendReply = async () => {
  if (!activeThread.value || (!replyText.value.trim() && !selectedFile.value) || isSending.value) return
  sendError.value = ''
  try {
    isSending.value = true
    let attachmentUrl: string | null = null
    let attachmentName: string | null = null

    if (selectedFile.value) {
      const formData = new FormData()
      formData.append('file', selectedFile.value)
      try {
        const uploadRes = await axios.post('http://localhost:3000/api/messages/upload', formData)
        attachmentUrl = uploadRes.data.url
        attachmentName = uploadRes.data.name || selectedFile.value.name
      } catch (uploadErr: any) {
        sendError.value = uploadErr?.response?.data?.message || t('msg.attachError')
        return
      }
    }

    await axios.post(
      `http://localhost:3000/api/messages/threads/${activeThread.value.id}/messages`,
      {
        content: replyText.value.trim(),
        attachmentUrl,
        attachmentName,
      },
    )
    replyText.value = ''
    clearSelectedFile()
    await selectThread(activeThread.value, false)
    await fetchThreads()
  } catch (error: any) {
    console.error('Failed to send message:', error)
    sendError.value = error?.response?.data?.message || t('msg.sendError')
  } finally {
    isSending.value = false
  }
}

const toggleMsgMenu = (messageId: number) => {
  sendError.value = ''
  confirmUnsendId.value = null
  openMenuMsgId.value = openMenuMsgId.value === messageId ? null : messageId
}

const startEditMessage = (msg: ThreadMessage) => {
  sendError.value = ''
  openMenuMsgId.value = null
  confirmUnsendId.value = null
  editingMsgId.value = msg.id
  editDraft.value = msg.content || ''
}

const cancelEditMessage = () => {
  editingMsgId.value = null
  editDraft.value = ''
}

const saveEditedMessage = async (msg: ThreadMessage) => {
  if (!activeThread.value || isSavingEdit.value) return
  const clean = editDraft.value.trim()
  if (!clean && !msg.attachment_url) return
  sendError.value = ''
  try {
    isSavingEdit.value = true
    const res = await axios.put(
      `http://localhost:3000/api/messages/threads/${activeThread.value.id}/messages/${msg.id}`,
      { content: clean },
    )
    msg.content = res.data.content
    msg.edited_at = res.data.edited_at
    editingMsgId.value = null
    editDraft.value = ''
    await fetchThreads(false, true)
  } catch (error: any) {
    console.error('Failed to edit message:', error)
    sendError.value = error?.response?.data?.message || t('msg.editError')
  } finally {
    isSavingEdit.value = false
  }
}

const requestUnsend = (messageId: number) => {
  sendError.value = ''
  confirmUnsendId.value = confirmUnsendId.value === messageId ? null : messageId
}

const unsendMessage = async (messageId: number) => {
  if (!activeThread.value || unsendingId.value !== null) return
  sendError.value = ''
  try {
    unsendingId.value = messageId
    await axios.delete(
      `http://localhost:3000/api/messages/threads/${activeThread.value.id}/messages/${messageId}`,
    )
    threadMessages.value = threadMessages.value.filter((m) => m.id !== messageId)
    confirmUnsendId.value = null
    openMenuMsgId.value = null
    if (editingMsgId.value === messageId) {
      editingMsgId.value = null
      editDraft.value = ''
    }
    await fetchThreads(false, true)
  } catch (error: any) {
    console.error('Failed to unsend message:', error)
    sendError.value = error?.response?.data?.message || t('msg.unsendError')
  } finally {
    unsendingId.value = null
  }
}

const createThread = async () => {
  if (!newSubject.value.trim() || !newContent.value.trim() || isCreatingThread.value) return
  try {
    isCreatingThread.value = true
    const res = await axios.post('http://localhost:3000/api/messages/threads', {
      subject: newSubject.value.trim(),
      category: newCategory.value,
      content: newContent.value.trim(),
    })
    showNewThreadModal.value = false
    newSubject.value = ''
    newContent.value = ''
    await fetchThreads()
    const newT = threads.value.find((t) => t.id === res.data.threadId)
    if (newT) {
      await selectThread(newT)
    }
  } catch (error) {
    console.error('Failed to create thread:', error)
  } finally {
    isCreatingThread.value = false
  }
}

const unreadThreadsCount = computed(
  () => threads.value.filter((t) => t.unread_count > 0).length,
)

const filteredThreads = computed(() => {
  if (filter.value === 'unread' && currentUser.value?.role === 'admin') {
    return threads.value.filter((t) => t.unread_count > 0)
  }
  if (filter.value === 'omapi') return threads.value.filter((t) => t.category === 'omapi')
  return threads.value
})

const handleMenuClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement | null
  if (!target?.closest('.bubble-actions')) {
    openMenuMsgId.value = null
    confirmUnsendId.value = null
  }
}

const handleMenuKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    openMenuMsgId.value = null
    confirmUnsendId.value = null
  }
}

onMounted(() => {
  fetchThreads(true)
  document.addEventListener('mousedown', handleMenuClickOutside)
  document.addEventListener('keydown', handleMenuKeydown)
  pollTimer = setInterval(async () => {
    await fetchThreads(false, true)
    if (activeThread.value && editingMsgId.value === null) {
      const prevSnapshot = JSON.stringify(
        threadMessages.value.map((m) => [m.id, m.content, m.edited_at]),
      )
      try {
        const res = await axios.get(
          `http://localhost:3000/api/messages/threads/${activeThread.value.id}/messages`,
        )
        const nextSnapshot = JSON.stringify(
          res.data.map((m: ThreadMessage) => [m.id, m.content, m.edited_at]),
        )
        if (nextSnapshot !== prevSnapshot) {
          const hadNewMessage = res.data.length > threadMessages.value.length
          threadMessages.value = res.data
          activeThread.value.unread_count = 0
          if (hadNewMessage) await scrollToBottom()
        }
      } catch {
        // Ignore transient poll errors
      }
    }
    store.fetchNotifications()
  }, 8000)
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
  document.removeEventListener('mousedown', handleMenuClickOutside)
  document.removeEventListener('keydown', handleMenuKeydown)
})
</script>

<template>
  <div class="messages-view fade-in">
    <div class="header-section mb-30">
      <h1 class="page-title text-blue">{{ t('msg.title') }}</h1>
      <p class="text-light-grey">{{ t('msg.subtitle') }}</p>
    </div>

    <div class="messages-container glass">
      <!-- Sidebar de messagerie -->
      <div class="inbox-sidebar">
        <!-- New thread button for clients -->
        <div class="inbox-new-thread" v-if="currentUser?.role !== 'admin'">
          <button class="btn btn-primary btn-new-thread" @click="showNewThreadModal = true">
            {{ t('msg.newThreadBtn') }}
          </button>
        </div>

        <div class="inbox-filters">
          <button :class="['filter-btn', { active: filter === 'all' }]" @click="filter = 'all'">
            {{ t('msg.filterAll') }}
          </button>
          <button
            v-if="currentUser?.role === 'admin'"
            :class="['filter-btn', { active: filter === 'unread' }]"
            @click="filter = 'unread'"
          >
            <span>{{ t('msg.filterUnread') }}</span>
            <span
              :class="['badge-count', { 'badge-empty': unreadThreadsCount === 0 }]"
              :title="t('dash.notifications')"
            >
              <svg
                v-if="unreadThreadsCount > 0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 11px; height: 11px"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              {{ unreadThreadsCount }}
            </span>
          </button>
          <button :class="['filter-btn', { active: filter === 'omapi' }]" @click="filter = 'omapi'">
            {{ t('msg.filterOmapi') }}
          </button>
        </div>

        <div class="message-list" v-if="!isLoadingThreads">
          <div
            v-for="thread in filteredThreads"
            :key="thread.id"
            :class="[
              'message-item',
              { unread: thread.unread_count > 0, active: activeThread?.id === thread.id },
            ]"
            @click="selectThread(thread)"
          >
            <div class="item-header">
              <span class="sender">{{ getThreadSender(thread) }}</span>
              <span class="date">{{
                formatMessageDate(thread.last_message_date || thread.created_at)
              }}</span>
            </div>
            <div class="subject">{{ thread.subject }}</div>
            <div class="preview">{{ thread.last_message }}</div>
          </div>
          <div v-if="filteredThreads.length === 0" class="empty-threads">
            {{ t('msg.emptyThreads') }}
          </div>
        </div>
        <div class="loading-threads" v-else>
          {{ t('msg.loadingThreads') }}
        </div>
      </div>

      <!-- Détail du message -->
      <div class="message-detail" v-if="activeThread">
        <div class="detail-header">
          <div class="sender-info">
            <div class="avatar">{{ getThreadSender(activeThread)[0] }}</div>
            <div>
              <h3>{{ getThreadSender(activeThread) }}</h3>
              <span class="date" v-if="currentUser?.role === 'admin'"
                >{{ t('msg.clientLabel') }} {{ activeThread.client_email }}</span
              >
              <span class="date" v-else>{{ t('msg.supportLabel') }}</span>
            </div>
          </div>
          <span :class="['category-badge', activeThread.category]">
            {{
              activeThread.category === 'omapi'
                ? t('msg.catOmapi')
                : activeThread.category === 'mandataire'
                  ? t('msg.catMandataire')
                  : t('msg.catSystem')
            }}
          </span>
        </div>

        <div class="detail-subject">
          <h2>{{ activeThread.subject }}</h2>
        </div>

        <div ref="detailBodyRef" class="detail-body" v-if="!isLoadingMessages">
          <div
            v-for="(msg, msgIdx) in threadMessages"
            :key="msg.id"
            :class="[
              'message-bubble-wrapper',
              {
                'sent-by-me': msg.sender_id === currentUser?.id,
                'menu-open': openMenuMsgId === msg.id,
              },
            ]"
          >
            <div v-if="msg.sender_id === currentUser?.id" class="bubble-actions">
              <button
                type="button"
                class="three-dots-btn"
                :title="t('msg.moreActions')"
                :aria-expanded="openMenuMsgId === msg.id"
                @click="toggleMsgMenu(msg.id)"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style="width: 16px; height: 16px">
                  <circle cx="12" cy="5" r="2"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                  <circle cx="12" cy="19" r="2"></circle>
                </svg>
              </button>

              <div
                v-if="openMenuMsgId === msg.id"
                :class="['msg-actions-menu', { 'menu-down': msgIdx < 2 }]"
              >
                <button
                  type="button"
                  class="msg-menu-item"
                  @click="startEditMessage(msg)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="width: 13px; height: 13px"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  <span>{{ t('msg.edit') }}</span>
                </button>

                <div v-if="confirmUnsendId === msg.id" class="msg-menu-confirm-row">
                  <button
                    type="button"
                    class="unsend-confirm-btn"
                    :disabled="unsendingId === msg.id"
                    @click="unsendMessage(msg.id)"
                  >
                    {{ t('msg.unsendConfirm') }}
                  </button>
                  <button
                    type="button"
                    class="unsend-cancel-btn"
                    :disabled="unsendingId === msg.id"
                    @click="confirmUnsendId = null"
                  >
                    ×
                  </button>
                </div>
                <button
                  v-else
                  type="button"
                  class="msg-menu-item danger"
                  @click="requestUnsend(msg.id)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="width: 13px; height: 13px"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                  </svg>
                  <span>{{ t('msg.unsend') }}</span>
                </button>
              </div>
            </div>
            <div class="message-bubble">
              <div class="bubble-sender" v-if="msg.sender_id !== currentUser?.id">
                {{ msg.sender_name }}
              </div>
              <div v-if="editingMsgId === msg.id" class="bubble-edit-box">
                <textarea
                  v-model="editDraft"
                  class="bubble-edit-textarea"
                  rows="2"
                  @keydown.ctrl.enter.prevent="saveEditedMessage(msg)"
                  @keydown.esc.prevent="cancelEditMessage"
                ></textarea>
                <div class="bubble-edit-actions">
                  <button
                    type="button"
                    class="bubble-edit-cancel"
                    :disabled="isSavingEdit"
                    @click="cancelEditMessage"
                  >
                    {{ t('common.cancel') }}
                  </button>
                  <button
                    type="button"
                    class="bubble-edit-save"
                    :disabled="(!editDraft.trim() && !msg.attachment_url) || isSavingEdit"
                    @click="saveEditedMessage(msg)"
                  >
                    {{ t('msg.saveEdit') }}
                  </button>
                </div>
              </div>
              <div class="bubble-content" v-else-if="msg.content">
                <p v-for="(paragraph, i) in msg.content.split('\n\n')" :key="i">
                  {{ paragraph }}
                </p>
              </div>
              <div v-if="msg.attachment_url" class="bubble-attachment">
                <a
                  v-if="isImageAttachment(msg.attachment_name, msg.attachment_url)"
                  :href="msg.attachment_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="attachment-image-link"
                  :title="t('msg.openAttachment')"
                >
                  <img
                    :src="msg.attachment_url"
                    :alt="msg.attachment_name || 'Attachment'"
                    class="attachment-image"
                  />
                </a>
                <a
                  v-else-if="isPdfAttachment(msg.attachment_name, msg.attachment_url)"
                  :href="msg.attachment_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="attachment-pdf-card"
                  :title="t('msg.openAttachment')"
                >
                  <iframe
                    :src="`${msg.attachment_url}#toolbar=0&navpanes=0&scrollbar=0`"
                    class="attachment-pdf-frame"
                    title="PDF preview"
                  ></iframe>
                  <span class="attachment-pdf-badge">PDF · {{ t('msg.openAttachment') }}</span>
                </a>
                <a
                  v-else
                  :href="msg.attachment_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="attachment-file-link"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="width: 14px; height: 14px; flex-shrink: 0"
                  >
                    <path
                      d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
                    ></path>
                  </svg>
                  <span>{{ msg.attachment_name || t('msg.openAttachment') }}</span>
                </a>
              </div>
              <div class="bubble-date">
                <span v-if="msg.edited_at" class="bubble-edited-tag">{{ t('msg.edited') }} · </span>
                {{ formatMessageDate(msg.created_at) }}
              </div>
            </div>
          </div>
        </div>
        <div class="loading-messages" v-else>
          {{ t('msg.loadingMessages') }}
        </div>

        <!-- System category is read-only for clients -->
        <div
          class="detail-reply"
          v-if="activeThread.category !== 'system' || currentUser?.role === 'admin'"
        >
          <div v-if="sendError" class="reply-error">{{ sendError }}</div>
          <div v-if="selectedFile" class="selected-attachment-chip">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="width: 14px; height: 14px; flex-shrink: 0"
            >
              <path
                d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
              ></path>
            </svg>
            <span class="att-chip-name">{{ selectedFile.name }}</span>
            <span class="att-chip-size">({{ formatFileSize(selectedFile.size) }})</span>
            <button
              type="button"
              class="att-chip-remove"
              @click="clearSelectedFile"
              :title="t('msg.removeAttachment')"
            >
              ×
            </button>
          </div>
          <textarea
            v-model="replyText"
            :placeholder="t('msg.replyPlaceholder')"
            class="reply-textarea"
            @keydown.ctrl.enter.prevent="sendReply"
          ></textarea>
          <input
            ref="fileInputRef"
            type="file"
            style="display: none"
            accept="image/*,.pdf,.doc,.docx,.txt,.csv,.xls,.xlsx,.zip"
            @change="handleFileSelect"
          />
          <div class="reply-actions">
            <button
              type="button"
              class="btn btn-secondary"
              @click="triggerFileSelect"
              :disabled="isSending"
              style="display: inline-flex; align-items: center; gap: 6px"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 14px; height: 14px"
              >
                <path
                  d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
                ></path>
              </svg>
              {{ t('msg.attachFile') }}
            </button>
            <button
              type="button"
              class="btn btn-primary"
              @click="sendReply"
              :disabled="(!replyText.trim() && !selectedFile) || isSending"
              style="display: inline-flex; align-items: center; gap: 8px"
            >
              <svg
                v-if="isSending"
                class="animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                style="width: 14px; height: 14px; animation: spin 1s linear infinite"
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"></circle>
                <path d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor"></path>
              </svg>
              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 14px; height: 14px; color: white"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
              <span>{{ isSending ? t('common.sending') : t('common.send') }}</span>
            </button>
          </div>
        </div>
        <div class="detail-readonly-alert" v-else>
          {{ t('msg.readonlyAlert') }}
        </div>
      </div>

      <div class="message-empty" v-else>
        <div
          class="empty-icon"
          style="
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 15px;
            color: #94a3b8;
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 64px; height: 64px"
          >
            <path
              d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
            ></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </div>
        <h3>{{ t('msg.emptySelect') }}</h3>
      </div>
    </div>

    <!-- Modal Nouvelle Discussion -->
    <div class="modal-backdrop" v-if="showNewThreadModal" @click.self="showNewThreadModal = false">
      <div class="modal-card glass animate-in">
        <div class="modal-header">
          <h3>{{ t('msg.modalTitle') }}</h3>
          <button class="close-btn" @click="showNewThreadModal = false">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>{{ t('msg.modalSubject') }}</label>
            <input
              type="text"
              v-model="newSubject"
              :placeholder="t('msg.modalSubjectPh')"
              class="form-control"
            />
          </div>
          <div class="form-group">
            <label>{{ t('msg.modalCategory') }}</label>
            <select v-model="newCategory" class="form-control">
              <option value="omapi">{{ t('msg.catOmapi') }}</option>
              <option value="mandataire">{{ t('msg.catMandataire') }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>{{ t('msg.modalMessage') }}</label>
            <textarea
              v-model="newContent"
              :placeholder="t('msg.modalMessagePh')"
              class="form-control text-area"
            ></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="showNewThreadModal = false">
            {{ t('common.cancel') }}
          </button>
          <button
            class="btn btn-primary"
            @click="createThread"
            :disabled="!newSubject.trim() || !newContent.trim() || isCreatingThread"
          >
            {{ isCreatingThread ? t('msg.modalCreating') : t('msg.modalCreate') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-title {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 5px;
}
.text-light-grey {
  color: #64748b;
}
.text-blue {
  color: var(--primary-blue);
}
.mb-30 {
  margin-bottom: 30px;
}

.messages-container {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  height: calc(100vh - 220px);
  min-height: 520px;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.inbox-sidebar {
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: #f8fafc;
}

.inbox-new-thread {
  padding: 15px;
  border-bottom: 1px solid #e2e8f0;
  background: white;
}

.btn-new-thread {
  width: 100%;
  justify-content: center;
  display: flex;
  align-items: center;
  gap: 8px;
}

.inbox-filters {
  display: flex;
  gap: 8px;
  padding: 15px;
  border-bottom: 1px solid #e2e8f0;
  background: white;
}

.filter-btn {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #64748b;
  background: #f1f5f9;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s;
}

.filter-btn.active {
  background: var(--primary-blue);
  color: white;
}

.badge-count {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: #ef4444;
  color: white;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.2;
}

.badge-count.badge-empty {
  background: #cbd5e1;
  color: #334155;
}

.filter-btn.active .badge-count.badge-empty {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

.message-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.message-item {
  padding: 15px 20px;
  border-bottom: 1px solid #e2e8f0;
  cursor: pointer;
  background: white;
  transition: all 0.2s;
}

.message-item:hover {
  background: #f1f5f9;
}

.message-item.active {
  background: #eff6ff;
  border-left: 4px solid var(--primary-blue);
}

.message-item.unread {
  background: #f8fafc;
}

.message-item.unread .sender {
  font-weight: 700;
  color: #0f172a;
}

.message-item.unread .subject {
  font-weight: 700;
  color: #0f172a;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.sender {
  font-size: 0.85rem;
  font-weight: 600;
  color: #475569;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.date {
  font-size: 0.75rem;
  color: #94a3b8;
}

.subject {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview {
  font-size: 0.8rem;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.empty-threads,
.loading-threads,
.loading-messages {
  padding: 30px;
  text-align: center;
  color: #94a3b8;
  font-size: 0.9rem;
}

/* Detail Panel */
.message-detail {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: white;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  border-bottom: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.sender-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--accent-orange);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
}

.detail-header h3 {
  font-size: 1rem;
  color: #1e293b;
  margin-bottom: 2px;
}

.category-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
}

.category-badge.omapi {
  background: #dbeafe;
  color: #1e40af;
}
.category-badge.mandataire {
  background: #fef3c7;
  color: #92400e;
}
.category-badge.system {
  background: #fee2e2;
  color: #991b1b;
}

.detail-subject {
  padding: 20px 30px;
  border-bottom: 1px solid #f1f5f9;
  flex-shrink: 0;
}

.detail-subject h2 {
  font-size: 1.3rem;
  color: #0f172a;
}

.detail-body {
  flex: 1;
  min-height: 0;
  padding: 30px;
  overflow-y: auto;
  font-size: 0.95rem;
  color: #334155;
  background: #f8fafc;
}

/* Chat Bubbles styling */
.message-bubble-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  width: 100%;
}

.message-bubble-wrapper.sent-by-me {
  justify-content: flex-end;
}

.bubble-actions {
  position: relative;
  display: inline-flex;
  align-items: center;
  opacity: 0.45;
  transition: opacity 0.18s ease;
}

.message-bubble-wrapper.sent-by-me:hover .bubble-actions,
.message-bubble-wrapper.sent-by-me:focus-within .bubble-actions,
.message-bubble-wrapper.menu-open .bubble-actions {
  opacity: 1;
}

.three-dots-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #64748b;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.three-dots-btn:hover,
.message-bubble-wrapper.menu-open .three-dots-btn {
  background: #e2e8f0;
  color: #0f172a;
}

.msg-actions-menu {
  position: absolute;
  right: 0;
  bottom: calc(100% + 6px);
  min-width: 138px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.14);
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 30;
}

.msg-actions-menu.menu-down {
  bottom: auto;
  top: calc(100% + 6px);
}

.msg-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #334155;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.msg-menu-item:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.msg-menu-item.danger {
  color: #dc2626;
}

.msg-menu-item.danger:hover {
  background: #fef2f2;
  color: #b91c1c;
}

.msg-menu-confirm-row {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px;
}

.unsend-confirm-btn,
.unsend-cancel-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #64748b;
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.unsend-confirm-btn {
  flex: 1;
  color: #ffffff;
  background: #dc2626;
  border-color: #dc2626;
}

.unsend-confirm-btn:hover:not(:disabled) {
  background: #b91c1c;
}

.unsend-cancel-btn:hover:not(:disabled) {
  background: #f1f5f9;
  color: #0f172a;
}

.bubble-edit-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 220px;
}

.bubble-edit-textarea {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: #ffffff;
  color: #0f172a;
  font-family: inherit;
  font-size: 0.9rem;
  resize: vertical;
  outline: none;
}

.bubble-edit-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}

.bubble-edit-cancel,
.bubble-edit-save {
  border: none;
  border-radius: 6px;
  padding: 5px 10px;
  font-family: inherit;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
}

.bubble-edit-cancel {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.bubble-edit-save {
  background: #ffffff;
  color: var(--primary-blue);
}

.bubble-edit-save:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.bubble-edited-tag {
  font-style: italic;
  opacity: 0.85;
}

.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  background: white;
  color: #1e293b;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

.message-bubble-wrapper.sent-by-me .message-bubble {
  background: var(--primary-blue);
  color: white;
  border-bottom-right-radius: 2px;
  border-color: var(--primary-blue);
}

.message-bubble-wrapper:not(.sent-by-me) .message-bubble {
  border-bottom-left-radius: 2px;
}

.bubble-sender {
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 4px;
  color: #4f46e5;
}

.bubble-content p {
  margin: 0 0 8px 0;
}
.bubble-content p:last-child {
  margin-bottom: 0;
}

.bubble-date {
  font-size: 0.68rem;
  color: #94a3b8;
  text-align: right;
  margin-top: 5px;
}

.message-bubble-wrapper.sent-by-me .bubble-date {
  color: rgba(255, 255, 255, 0.75);
}

.detail-reply {
  padding: 18px 30px;
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
  flex-shrink: 0;
}

.reply-error {
  margin-bottom: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
  font-size: 0.85rem;
  font-weight: 600;
}

.selected-attachment-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  padding: 6px 12px;
  border-radius: 8px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e40af;
  font-size: 0.83rem;
  font-weight: 600;
  max-width: 100%;
}

.att-chip-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 260px;
}

.att-chip-size {
  color: #64748b;
  font-weight: 500;
}

.att-chip-remove {
  background: none;
  border: none;
  color: #1e40af;
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
}

.bubble-attachment {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.attachment-image-link {
  display: block;
  border-radius: 8px;
  overflow: hidden;
}

.attachment-image {
  display: block;
  max-width: 240px;
  max-height: 180px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid rgba(15, 23, 42, 0.12);
}

.attachment-pdf-card {
  display: flex;
  flex-direction: column;
  width: 240px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.14);
  background: #ffffff;
  text-decoration: none;
  color: #1e293b;
}

.attachment-pdf-frame {
  width: 100%;
  height: 170px;
  border: none;
  pointer-events: none;
  background: #f1f5f9;
}

.attachment-pdf-badge {
  display: block;
  padding: 6px 10px;
  font-size: 0.76rem;
  font-weight: 700;
  color: #0f172a;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  text-align: center;
}

.attachment-file-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.06);
  color: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  word-break: break-all;
}

.attachment-file-link:hover {
  text-decoration: underline;
}

.message-bubble-wrapper.sent-by-me .attachment-file-link {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.detail-readonly-alert {
  padding: 20px;
  text-align: center;
  background: #fff1f2;
  color: #9f1239;
  font-size: 0.85rem;
  font-weight: 600;
  border-top: 1px solid #ffe4e6;
  flex-shrink: 0;
}

.reply-textarea {
  width: 100%;
  height: 80px;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  resize: none;
  font-family: inherit;
  font-size: 0.9rem;
  margin-bottom: 10px;
  outline: none;
}

.reply-textarea:focus {
  border-color: var(--primary-blue);
}

.reply-actions {
  display: flex;
  justify-content: space-between;
}

.btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background: var(--primary-blue);
  color: white;
}
.btn-primary:hover {
  opacity: 0.9;
}
.btn-primary:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

.btn-secondary {
  background: #e2e8f0;
  color: #475569;
}
.btn-secondary:hover {
  background: #cbd5e1;
}

.message-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #94a3b8;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 15px;
}

/* Modal styling */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-card {
  background: white;
  width: 480px;
  max-width: 90%;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.modal-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.modal-header h3 {
  margin: 0;
  font-size: 1.15rem;
  color: #0f172a;
}
.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #64748b;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 16px;
}
.form-group label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #475569;
  margin-bottom: 6px;
}
.form-control {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  font-family: inherit;
  font-size: 0.9rem;
  outline: none;
}
.form-control:focus {
  border-color: var(--primary-blue);
}
.text-area {
  height: 100px;
  resize: none;
}

.modal-footer {
  padding: 16px 20px;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.animate-in {
  animation: scaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes scaleUp {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@media (max-width: 900px) {
  .messages-container {
    grid-template-columns: 1fr;
  }
  .inbox-sidebar {
    display: none;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
