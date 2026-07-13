<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { getPaginationRowModel, type Column } from '@tanstack/vue-table'
import HabitForm from '~/components/habitItems/HabitForm.vue'
import type { UpdateHabitItem } from '#shared/types/ui'

definePageMeta({
  middleware: ['authenticated'],
  layout: 'dashboard'
})

const openModal = ref(false)
const updateHabitItem = ref<UpdateHabitItem | undefined>(undefined)

const buttonProps = {
  text: 'Add a Habit',
  handler: () => {
    openModal.value = true
  }
}

const { data: habitItems, refresh: refreshHabitItems } = useFetch(
  '/api/v1/habitItem?order=desc'
)

type DisplayHabitItem = Omit<HabitItem, 'created_at' | 'created_by'>

const convert = (item: HabitItem): DisplayHabitItem => ({
  id: item.id,
  name: item.name,
  dataType: item.dataType,
  graphType: item.graphType,
  status: item.status,
  notes: item.notes ?? '',
  goalId: item.goalId
})

const displayHabitItem = computed(() => {
  const items = habitItems.value?.map((i) => {
    const habitItem: HabitItem = {
      ...i,
      created_at: new Date(i.created_at)
    }
    return convert(habitItem)
  })
  return items
})

const UBadge = resolveComponent('UBadge')
const UDropdownMenu = resolveComponent('UDropdownMenu')
const UButton = resolveComponent('UButton')
const UTooltip = resolveComponent('UTooltip')
const USelect = resolveComponent('USelect')

const DESCRIPTION_LENGTH = 20

const status = (
  Object.values(HabitStatus) as [HabitStatus, ...HabitStatus[]]
).map(i => ({
  label: i.toLocaleLowerCase(),
  value: i
}))
type StatusUpdate = {
  id: string
  status: HabitStatus
}
const toast = useToast()

async function updateStatus(item: StatusUpdate) {
  try {
    await $fetch('/api/v1/habitItem', {
      method: 'PATCH',
      body: {
        id: item.id,
        status: item.status
      }
    })
    refreshHabitItems()
    toast.add({
      title: 'Updated status successfully',
      color: 'success'
    })
  } catch (e) {
    console.error(e)
    toast.add({
      title: 'Failed to update status',
      color: 'error'
    })
  }
}

async function deleteStatus(id: string) {
  try {
    await $fetch(`/api/v1/habitItem/${id}`, {
      method: 'DELETE'
    })
    refreshHabitItems()
    toast.add({
      title: 'Deleted the habit successfully',
      color: 'success'
    })
  } catch (e) {
    console.error(e)
    toast.add({
      title: 'Failed to delete the habit',
      color: 'error'
    })
  }
}

function handleUpdateModal(item: DisplayHabitItem) {
  updateHabitItem.value = {
    id: item.id,
    dataType: item.dataType,
    goalId: item.goalId,
    graphType: item.graphType ?? undefined,
    name: item.name,
    notes: item.notes ?? undefined
  }
  openModal.value = true
}

const columns: TableColumn<DisplayHabitItem>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => getHeader(column, 'Name')
  },
  {
    accessorKey: 'notes',
    header: ({ column }) => getHeader(column, 'Notes'),
    cell: ({ row }) => {
      const desc = row.getValue('notes') as string
      const truncated_desc = truncateString(desc, DESCRIPTION_LENGTH)
      return h(
        UTooltip,
        {
          text: desc
        },
        () => truncated_desc
      )
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      return h(USelect, {
        'items': status,
        'class': `w-24 ${row.original.status === HabitStatus.Active ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`,
        'modelValue': row.original.status,
        'onUpdate:modelValue': (value: HabitStatus) => {
          updateStatus({
            id: row.original.id,
            status: value
          })
        }
      })
    }
  },
  {
    accessorKey: 'dataType',
    header: 'Data Type',
    cell: ({ row }) => {
      const status = row.getValue('dataType') as HabitDataType
      return h(UBadge, { color: 'neutral', variant: 'soft' }, () =>
        status.toLocaleLowerCase()
      )
    }
  },
  {
    accessorKey: 'graphType',
    header: 'Graph Type',
    cell: ({ row }) => {
      const status = row.getValue('graphType') as HabitGraphType
      return h(UBadge, { color: 'neutral', variant: 'outline' }, () =>
        status.toLocaleLowerCase()
      )
    }
  },
  {
    accessorKey: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const id = row.original.id
      return h(
        'div',
        {
          class: 'flex gap-2'
        },
        [
          h(UButton, {
            icon: 'i-lucide-pencil',
            size: 'xs',
            variant: 'subtle',
            color: 'warning',
            onClick: () => {
              handleUpdateModal(row.original)
            }
          }),
          h(UButton, {
            icon: 'i-lucide-trash',
            size: 'xs',
            variant: 'subtle',
            color: 'error',
            onClick: () => {
              deleteStatus(id)
            }
          })
        ]
      )
    }
  }
]

function getHeader(column: Column<DisplayHabitItem>, label: string) {
  const isSorted = column.getIsSorted()

  return h(
    UDropdownMenu,
    {
      'content': {
        align: 'start'
      },
      'aria-label': 'Actions dropdown',
      'items': [
        {
          label: 'Asc',
          type: 'checkbox',
          icon: 'i-lucide-arrow-up-narrow-wide',
          checked: isSorted === 'asc',
          onSelect: () => {
            if (isSorted === 'asc') {
              column.clearSorting()
            } else {
              column.toggleSorting(false)
            }
          }
        },
        {
          label: 'Desc',
          icon: 'i-lucide-arrow-down-wide-narrow',
          type: 'checkbox',
          checked: isSorted === 'desc',
          onSelect: () => {
            if (isSorted === 'desc') {
              column.clearSorting()
            } else {
              column.toggleSorting(true)
            }
          }
        }
      ]
    },
    () =>
      h(UButton, {
        'color': 'neutral',
        'variant': 'ghost',
        label,
        'icon': isSorted
          ? isSorted === 'asc'
            ? 'i-lucide-arrow-up-narrow-wide'
            : 'i-lucide-arrow-down-wide-narrow'
          : 'i-lucide-arrow-up-down',
        'class': '-mx-2.5 data-[state=open]:bg-elevated',
        'aria-label': `Sort by ${isSorted === 'asc' ? 'descending' : 'ascending'}`
      })
  )
}

const sorting = ref([])
const table = useTemplateRef('table')
const columnFilters = ref([])
const pagination = ref({
  pageIndex: 0,
  pageSize: 10
})
const globalFilter = ref('')
const closeModal = () => {
  refreshHabitItems()
  openModal.value = false
}
</script>

<template>
  <div>
    <UModal
      v-model:open="openModal"
      class="p-2"
      close-icon="i-lucide-arrow-right"
    >
      <template #content>
        <div class="">
          <HabitForm
            :habit-item="updateHabitItem"
            :on-success="closeModal"
            :on-error="closeModal"
          />
        </div>
      </template>
    </UModal>

    <DashboardLayout
      title="Habits"
      :button-props="buttonProps"
    >
      <template #table>
        <UCard>
          <div class="flex flex-col">
            <div class="flex w-full gap-8 flex-wrap md:flex-nowrap">
              <UInput
                :model-value="
                  table?.tableApi?.getColumn('name')?.getFilterValue() as string
                "
                class=""
                placeholder="Filter name..."
                @update:model-value="
                  table?.tableApi?.getColumn('name')?.setFilterValue($event)
                "
              />
            </div>
            <UTable
              ref="table"
              v-model:sorting="sorting"
              v-model:column-filters="columnFilters"
              v-model:pagination="pagination"
              v-model:global-filter="globalFilter"
              :data="displayHabitItem"
              :columns="columns"
              sticky
              :pagination-options="{
                getPaginationRowModel: getPaginationRowModel()
              }"
            />
            <div class="flex justify-end border-t border-default pt-4 px-4">
              <UPagination
                :page="
                  (table?.tableApi?.getState().pagination.pageIndex || 0) + 1
                "
                :items-per-page="
                  table?.tableApi?.getState().pagination.pageSize
                "
                :total="table?.tableApi?.getFilteredRowModel().rows.length"
                @update:page="(p) => table?.tableApi?.setPageIndex(p - 1)"
              />
            </div>
          </div>
        </UCard>
      </template>
    </DashboardLayout>
  </div>
</template>
