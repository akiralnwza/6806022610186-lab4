// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { borrowRequest, returnRequest, removeRequest } from '../api';
import { USER_ID } from '../user';
import type { Equipment } from '../types';

type Props = {
  item: Equipment;
};

export function EquipmentRow({ item }: Props) {
  const queryClient = useQueryClient();

  const borrow = useMutation({
    mutationFn: () => borrowRequest(item.id, USER_ID),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  const giveBack = useMutation({
    mutationFn: () => returnRequest(item.id),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  const remove = useMutation({
    mutationFn: () => removeRequest(item.id),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  const isBusy = borrow.isPending || giveBack.isPending || remove.isPending;
  const activeError = borrow.error || giveBack.error || remove.error;

  return (
    <li>
      <span>
        {item.name} · {item.status === 'available' ? 'ว่าง' : `${item.borrowedBy}ยืม`}
      </span>

      <button
        type="button"
        disabled={isBusy}
        onClick={() => borrow.mutate()}
      >
        ยืม
      </button>

      <button
        type="button"
        disabled={isBusy}
        onClick={() => giveBack.mutate()}
      >
        คืน
      </button>

      <button
        type="button"
        disabled={isBusy}
        onClick={() => remove.mutate()}
      >
        ลบ
      </button>

      {activeError && (
        <span role="alert">
          {activeError instanceof Error
            ? activeError.message
            : 'เกิดข้อผิดพลาด'}
        </span>
      )}
    </li>
  );
}