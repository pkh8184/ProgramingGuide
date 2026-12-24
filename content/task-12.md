# 과제 12: 퀘스트 진행
> 지금 상태에 따라 할 수 있는 일을 다르게 한다.

## 만들 것

슬라임 3마리를 잡는 퀘스트다. `시작 전 → 진행 중 → 완료 가능 → 끝남` 순서로 바뀐다.

## 조건

- [ ] 상태를 `enum`으로 만든다.
- [ ] 받기 전에 잡은 것은 세지 않는다.
- [ ] 보상은 한 번만 받는다.
- [ ] 3마리를 넘게 잡아도 3에서 멈춘다.

## 시작 코드

```csharp file
using UnityEngine;

public enum QuestState { Ready, Playing, CanFinish, Finished }

public class Quest
{
    public QuestState State { get; private set; }

    public void Accept()
    {
        // 여기에 작성
    }

    public void AddKill()
    {
        // 여기에 작성
    }

    public bool TryFinish()
    {
        // 여기에 작성
        return false;
    }
}

public class QuestTask : MonoBehaviour
{
    private void Start()
    {
        Quest quest = new Quest();
        quest.AddKill();                  // 받기 전
        quest.Accept();
        quest.AddKill();
        quest.AddKill();
        Debug.Log(quest.TryFinish());
        quest.AddKill();
        Debug.Log(quest.State);
        Debug.Log(quest.TryFinish());
        Debug.Log(quest.TryFinish());
        // 목표: False, CanFinish, True, False
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 함수마다 맨 앞에서 상태를 확인하고, 맞지 않으면 `return`한다.
- 잡은 수가 3이 되는 순간 상태를 `CanFinish`로 바꾼다. 그 뒤에는 더 세지 않는다.

관련 페이지: [enum (상태 구분)](enum.html), [프로퍼티 (읽기 전용 공개)](property.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public enum QuestState { Ready, Playing, CanFinish, Finished }

public class Quest
{
    private const int NeedCount = 3;
    private int count;

    public QuestState State { get; private set; }

    public void Accept()
    {
        if (State == QuestState.Ready)
        {
            State = QuestState.Playing;
        }
    }

    public void AddKill()
    {
        if (State != QuestState.Playing)
        {
            return;
        }

        count++;
        if (count >= NeedCount)
        {
            State = QuestState.CanFinish;
        }
    }

    public bool TryFinish()
    {
        if (State != QuestState.CanFinish)
        {
            return false;
        }
        State = QuestState.Finished;
        return true;
    }
}

public class QuestTask : MonoBehaviour
{
    private void Start()
    {
        Quest quest = new Quest();
        quest.AddKill();                  // 받기 전
        quest.Accept();
        quest.AddKill();
        quest.AddKill();
        Debug.Log(quest.TryFinish());
        quest.AddKill();
        Debug.Log(quest.State);
        Debug.Log(quest.TryFinish());
        Debug.Log(quest.TryFinish());
        // 출력: False, CanFinish, True, False
    }
}
```

`enum`은 첫 번째 값으로 시작한다. 그래서 `State`를 정하지 않아도 `Ready`다.

</details>

## 더 해보기

- 상태가 바뀔 때 알리는 이벤트를 추가한다.
