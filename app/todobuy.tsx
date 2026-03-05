import { View, ScrollView } from "react-native";
import {
  Appbar,
  Button,
  Checkbox,
  List,
  Surface,
  TextInput,
} from "react-native-paper";
import { useEffect, useState } from "react";

import {
  initDB,
  getItems,
  addItem,
  updateItem,
  deleteItem,
  toggleItem,
} from "./todobuy-db";

type Item = {
  id: number;
  name: string;
  note: string;
  bought: number;
};

export default function TodoBuyPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  async function loadData() {
    const data: any = await getItems();
    setItems(data);
  }

  useEffect(() => {
    initDB();
    loadData();
  }, []);

  async function handleSave() {
    if (!name) return;

    if (editId) {
      await updateItem(editId, name, note);
      setEditId(null);
    } else {
      await addItem(name, note);
    }

    setName("");
    setNote("");
    loadData();
  }

  async function handleDelete(id: number) {
    await deleteItem(id);
    loadData();
  }

  async function handleToggle(item: Item) {
    await toggleItem(item.id, item.bought);
    loadData();
  }

  function handleEdit(item: Item) {
    setName(item.name);
    setNote(item.note);
    setEditId(item.id);
  }

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="To Buy List" />
      </Appbar.Header>

      <View style={{ padding: 16, flex: 1 }}>
        <Surface style={{ padding: 16, borderRadius: 8, elevation: 4 }}>
          <TextInput
            label="Nama Barang"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={{ marginBottom: 8 }}
          />

          <TextInput
            label="Catatan (opsional)"
            value={note}
            onChangeText={setNote}
            mode="outlined"
            style={{ marginBottom: 8 }}
          />

          <Button mode="contained" onPress={handleSave}>
            {editId ? "Update" : "Tambah"}
          </Button>
        </Surface>

        <ScrollView style={{ marginTop: 16 }}>
          {items.map((item) => (
            <Surface
              key={item.id}
              style={{
                marginBottom: 12,
                borderRadius: 8,
                elevation: 2,
                padding: 12,
              }}
            >
              <List.Item
                title={item.name}
                description={item.note}
                left={() => (
                  <Checkbox
                    status={item.bought ? "checked" : "unchecked"}
                    onPress={() => handleToggle(item)}
                  />
                )}
                right={() => (
                  <View style={{ flexDirection: "row" }}>
                    <Button
                      mode="outlined"
                      onPress={() => handleEdit(item)}
                      style={{ marginRight: 8 }}
                    >
                      Edit
                    </Button>
                    <Button
                      mode="outlined"
                      onPress={() => handleDelete(item.id)}
                    >
                      Hapus
                    </Button>
                  </View>
                )}
              />
            </Surface>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}