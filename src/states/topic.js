import { create } from "zustand";

const useTopicStore = create((set) => ({
    tableData: [],
    tableLoading: false,
    tableError: false,
    modalOpen: false,
    allowedProject: [],
    edit: false,
    updateEdit: (val) => set({ edit: val}),
    setAllowedProject: (val) => set({ allowedProject: val }),
    updateTableData: (val) => set({ tableData: val }),
    updateTableLoading: (val) => set({ tableLoading: val }),
    updateTableError: (val) => set({ tableError: val }),
    updateModalOpen: (val) => set({ modalOpen: val }),
    resetState: () =>
        set(() => ({
            tableData: [],
            tableLoading: false,
            tableError: false,
            modalOpen: false,
            allowedProject: [],
            edit: false
        })),
}));

export default useTopicStore;
