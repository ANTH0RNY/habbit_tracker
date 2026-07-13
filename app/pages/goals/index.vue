<script lang="ts" setup>
import type { TableColumn } from '@nuxt/ui'
import DashboardLayout from '~/components/DashboardLayout.vue'
import { h, resolveComponent } from 'vue'
import { formatDate, formatMonthYear } from '~~/shared/utils/ui_functions'
import { getPaginationRowModel, type Column } from '@tanstack/vue-table'
import GoalForm from '~/components/goals/GoalForm.vue'
import type { UpdateGoal } from '#shared/types/ui'

definePageMeta({
  middleware: ['authenticated'],
  layout: 'dashboard'
})

const openModal = ref(false)
const updateGoal = ref<UpdateGoal | undefined>(undefined)
const toast = useToast()

const buttonProps = {
  text: 'Add Goal',
  handler: () => {
    openModal.value = true
  }
}

const goalStatuses = Object.values(GoalStatus) as [GoalStatus, ...GoalStatus[]]
const goalItems = goalStatuses.map(i => ({
  label: i.toLocaleLowerCase(),
  value: i
}))

const { data: goals, refresh: refreshGoals } = useFetch(
  '/api/v1/goal?order=desc'
)

type DisplayGoal = Omit<Goal, 'notes' | 'created_at' | 'created_by'>

const convert = (item: Goal): DisplayGoal => ({
  id: item.id,
  description: item.description,
  durationMonths: item.durationMonths,
  name: item.name,
  startMonth: item.startMonth,
  status: item.status
})

const selectedStatus = ref<GoalStatus | undefined>(undefined)

const displayGoal = computed(() => {
  const items = goals.value?.map((i) => {
    const goal: Goal = {
      ...i,
      created_at: new Date(i.created_at)
    }
    return convert(goal)
  })

  if (!selectedStatus.value) {
    return items
  }

  return items?.filter(i => i.status === selectedStatus.value)
})

const UButton = resolveComponent('UButton')
const UDropdownMenu = resolveComponent('UDropdownMenu')
const USelect = resolveComponent('uSelect')

const DESCRIPTION_LENGTH = 20

type GoalItem = {
  id: string
  status: GoalStatus
}

async function updateStatus(item: GoalItem) {
  try {
    await $fetch('/api/v1/goal', {
      method: 'PATCH',
      body: {
        id: item.id,
        status: item.status
      }
    })
    refreshGoals()
    toast.add({
      title: 'Successfully updated status',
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
const getSelectStyles = (status: GoalStatus): string => {
  switch (status) {
    case GoalStatus.Active: {
      return 'text-blue-500 bg-blue-50'
    }
    case GoalStatus.Finished: {
      return 'text-green-500 bg-green-50'
    }
    case GoalStatus.Paused: {
      return 'text-yellow-500 bg-yellow-50'
    }
    case GoalStatus.Failed: {
      return 'text-red-500 bg-red-50'
    }
  }
}

function handleUpdateModal(item: DisplayGoal) {
  updateGoal.value = {
    id: item.id,
    description: item.description ?? undefined,
    durationMonths: item.durationMonths,
    name: item.name,
    startMonth: item.startMonth
  }
  openModal.value = true
}

const columns: TableColumn<DisplayGoal>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => getHeader(column, 'Name')
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      return h(USelect, {
        'items': goalItems,
        'class': `w-24 ${getSelectStyles(row.original.status)}`,
        'modelValue': row.original.status,
        'onUpdate:modelValue': (value: GoalStatus) => {
          updateStatus({
            id: row.original.id,
            status: value
          })
        }
      })
    }
  },
  {
    accessorKey: 'description',
    header: 'Description',
    cell: ({ row }) => {
      const desc = row.getValue('description') as string
      return desc ? truncateString(desc, DESCRIPTION_LENGTH) : '--'
    }
  },
  {
    accessorKey: 'startMonth',
    header: ({ column }) => getHeader(column, 'Starting Month'),
    cell: ({ row }) => {
      const dt = row.original.startMonth
      return formatMonthYear(dt)
    }
  },
  {
    accessorKey: 'durationMonths',
    header: ({ column }) => getHeader(column, 'End Month'),
    cell: ({ row }) => {
      const endMonth = new Date(row.original.startMonth)
      const durationMonths = row.original.durationMonths
      endMonth.setMonth(endMonth.getMonth() + durationMonths - 1)

      return formatMonthYear(formatDate(endMonth))
    }
  },
  {
    accessorKey: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      // const id = row.original.id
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
          })
        ]
      )
    }
  }
]

function getHeader(column: Column<DisplayGoal>, label: string) {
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
  pageSize: 5
})

const globalFilter = ref('')
const closeModal = () => {
  refreshGoals()
  openModal.value = false
  // console.log("Closing Modal");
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
        <GoalForm
          :goal="updateGoal"
          :on-success="closeModal"
          :on-error="closeModal"
        />
      </template>
    </UModal>

    <DashboardLayout
      title="Goals"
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
                class="rounded-full! w-full"
                placeholder="Filter name..."
                @update:model-value="
                  table?.tableApi?.getColumn('name')?.setFilterValue($event)
                "
              />
              <div class="flex gap-2 w-fit ms-auto">
                <UButton
                  v-for="item in goalStatuses"
                  :key="item"
                  class="rounded-full flex items-center px-4 py-2! hover:cursor-pointer"
                  :variant="selectedStatus === item ? 'solid' : 'outline'"
                  size="sm"
                  @click="() => (selectedStatus = item)"
                >
                  <span>
                    {{ item }}
                  </span>
                </UButton>
              </div>
            </div>
            <UTable
              ref="table"
              v-model:sorting="sorting"
              v-model:column-filters="columnFilters"
              v-model:pagination="pagination"
              v-model:global-filter="globalFilter"
              :data="displayGoal"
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
